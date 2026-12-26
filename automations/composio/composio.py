#!/usr/bin/env python3
"""Resize the Composio gateway for the Gus accounts: one command, no browsing.

Composio's MCP server at ``https://connect.composio.dev/mcp`` mounts twelve
meta-tools, not one tool per action, so every call has to walk the same ladder:
search for an action, read its schema, then execute it through
``COMPOSIO_MULTI_EXECUTE_TOOL``. This file does that ladder in one shell command
and works in agent presets that do not mount the meta-tools.

The API key never appears in argv, stdout or a log: it is read from the
``COMPOSIO_GUS_API_KEY`` environment variable, and when that is unset the
script re-executes itself through the Jarvis vault helper, which puts the
keyring entry ``composio-gus-api-key`` into the child's environment.

Usage::

    composio.py tools [FILTER]                  # the meta-tools this server exposes
    composio.py search "QUERY" [--toolkit X]    # which action does a job
    composio.py schema SLUG [SLUG ...]          # exact arguments for an action
    composio.py exec SLUG '{json args}'         # run one action
    composio.py proxy TOOLKIT METHOD PATH [--param name=value[=query]] [--body JSON]
    composio.py get                             # current Instagram profile fields

Examples::

    composio.py get
    composio.py search "facebook page update about phone" --toolkit facebook
    composio.py proxy instagram GET /29602664312683838

Anything that writes to a client account needs Marcus's yes first, with the
exact field and value, per the workspace AGENTS.md.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import urllib.request

MCP_URL = os.environ.get("COMPOSIO_MCP_URL", "https://connect.composio.dev/mcp")
KEY_ENV = "COMPOSIO_GUS_API_KEY"
VAULT_LABEL = "composio-gus-api-key"
IG_USER_ID = "29602664312683838"
PROTOCOL = "2025-06-18"


def _vault_script():
    roots = [
        os.environ.get("JARVIS_ROOT"),
        os.environ.get("J"),
        os.path.expanduser("~/Documents/deepseek-harness/default-workspace/Jarvis"),
    ]
    for root in roots:
        if not root:
            continue
        path = os.path.join(root, "sandbox/tools/vault.py")
        if os.path.exists(path):
            return path
    return None


def ensure_key():
    """Put the consumer key in the environment without ever printing it."""
    if os.environ.get(KEY_ENV):
        return
    vault = _vault_script()
    if not vault or not shutil.which("python3"):
        sys.exit(
            f"{KEY_ENV} is not set and the vault helper was not found. "
            "Run: vault.py run --secret "
            f"{VAULT_LABEL}={KEY_ENV} -- composio.py ..."
        )
    os.execv(
        shutil.which("python3"),
        [
            "python3",
            vault,
            "run",
            "--secret",
            f"{VAULT_LABEL}={KEY_ENV}",
            "--",
            sys.executable,
            os.path.abspath(__file__),
            *sys.argv[1:],
        ],
    )


class Gateway:
    """Minimal MCP streamable-HTTP session against Composio."""

    def __init__(self):
        self.sid = None
        self.next_id = 0

    def _post(self, payload):
        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "x-consumer-api-key": os.environ[KEY_ENV],
        }
        if self.sid:
            headers["Mcp-Session-Id"] = self.sid
        req = urllib.request.Request(
            MCP_URL, data=json.dumps(payload).encode(), headers=headers, method="POST"
        )
        with urllib.request.urlopen(req, timeout=180) as resp:
            self.sid = resp.headers.get("Mcp-Session-Id", self.sid)
            body = resp.read().decode("utf-8", "replace")
            ctype = resp.headers.get("Content-Type", "")
        if "text/event-stream" in ctype:
            frames = [
                json.loads(line[5:].strip())
                for line in body.splitlines()
                if line.startswith("data:") and line[5:].strip()
            ]
            return frames[-1] if frames else None
        return json.loads(body) if body.strip() else None

    def request(self, method, params=None):
        self.next_id += 1
        return self._post(
            {"jsonrpc": "2.0", "id": self.next_id, "method": method, "params": params or {}}
        )

    def open(self):
        self.request(
            "initialize",
            {
                "protocolVersion": PROTOCOL,
                "capabilities": {},
                "clientInfo": {"name": "sugs-composio", "version": "1.0"},
            },
        )
        self._post({"jsonrpc": "2.0", "method": "notifications/initialized", "params": {}})
        return self

    def tool(self, name, arguments):
        try:
            reply = self.request("tools/call", {"name": name, "arguments": arguments})
        except TypeError:
            # Notifications get an empty 202 body; only tool calls reach here.
            raise
        error = (reply or {}).get("error")
        if error:
            sys.exit(f"gateway error: {error.get('message', error)}")
        result = reply.get("result", {})
        text = "\n".join(
            part.get("text", "")
            for part in result.get("content", [])
            if part.get("type") == "text"
        )
        if result.get("isError"):
            sys.exit("tool failed: " + text)
        return text


def _payload(text):
    """The meta-tools answer with JSON inside a text block."""
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return {"raw": text}


def cmd_tools(gw, argv):
    pattern = (argv[0] if argv else "").lower()
    names = []
    for tool in gw.request("tools/list").get("result", {}).get("tools", []):
        if pattern and pattern not in tool["name"].lower():
            continue
        names.append(tool["name"])
        print(tool["name"])
    print(f"# {len(names)} tool(s)")


def cmd_search(gw, argv):
    if not argv:
        sys.exit('usage: composio.py search "what you want to do" [--toolkit X]')
    query = argv[0]
    toolkit = None
    if "--toolkit" in argv:
        toolkit = argv[argv.index("--toolkit") + 1]
    args = {"query": query}
    if toolkit:
        args["toolkits"] = [toolkit]
    data = _payload(gw.tool("COMPOSIO_SEARCH_TOOLS", args)).get("data", {})
    for hit in data.get("results", []):
        print("use case:", hit.get("use_case"))
        print("primary:", ", ".join(hit.get("primary_tool_slugs") or []))
        print("related:", ", ".join(hit.get("related_tool_slugs") or []))
    for status in data.get("toolkit_connection_statuses", []):
        print(f"toolkit {status.get('toolkit')}: connected={status.get('has_active_connection')}")


def cmd_schema(gw, argv):
    if not argv:
        sys.exit("usage: composio.py schema SLUG [SLUG ...]")
    data = _payload(gw.tool("COMPOSIO_GET_TOOL_SCHEMAS", {"tool_slugs": argv})).get("data", {})
    print(json.dumps(data.get("tool_schemas", data), indent=2)[:12000])


def cmd_exec(gw, argv):
    if len(argv) < 2:
        sys.exit("usage: composio.py exec SLUG '{json args}'")
    slug = argv[0]
    args = json.loads(argv[1]) if argv[1].strip() else {}
    data = _payload(
        gw.tool(
            "COMPOSIO_MULTI_EXECUTE_TOOL",
            {
                "tools": [{"tool_slug": slug, "arguments": args}],
                "thought": f"Run {slug} on the Gus accounts",
                "current_step": "EXECUTING",
            },
        )
    )
    print(json.dumps(data, indent=2)[:12000])


def cmd_proxy(gw, argv):
    if len(argv) < 3:
        sys.exit(
            "usage: composio.py proxy TOOLKIT METHOD PATH "
            "[--param name=value[=query]] [--body JSON]"
        )
    toolkit, method, endpoint = argv[0], argv[1].upper(), argv[2]
    params, body = [], None
    rest = argv[3:]
    if "--param" in rest:
        for raw in rest[rest.index("--param") + 1 :]:
            if raw.startswith("--"):
                break
            name, _, value = raw.partition("=")
            where = "header"
            if value.endswith(":query"):
                value, where = value[: -len(":query")], "query"
            params.append({"name": name, "value": value, "type": where})
    if "--body" in rest:
        body = json.loads(rest[rest.index("--body") + 1])
    args = {"toolkit_slug": toolkit, "method": method, "endpoint": endpoint}
    if params:
        args["parameters"] = params
    if body is not None:
        args["body"] = body
    print(json.dumps(_payload(gw.tool("COMPOSIO_PROXY_EXECUTE", args)), indent=2)[:12000])


def cmd_get(gw, argv):
    args = {
        "ig_user_id": "me",
        "fields": "id,username,name,account_type,followers_count,media_count",
    }
    data = _payload(
        gw.tool(
            "COMPOSIO_MULTI_EXECUTE_TOOL",
            {
                "tools": [{"tool_slug": "INSTAGRAM_GET_USER_INFO", "arguments": args}],
                "thought": "Read the Instagram profile before drafting a change",
                "current_step": "READING_PROFILE",
            },
        )
    )
    for result in data.get("data", {}).get("results", []):
        print(json.dumps(result.get("response", {}).get("data", result), indent=2))


COMMANDS = {
    "tools": cmd_tools,
    "search": cmd_search,
    "schema": cmd_schema,
    "exec": cmd_exec,
    "proxy": cmd_proxy,
    "get": cmd_get,
}


def main(argv):
    if not argv or argv[0] in {"-h", "--help"}:
        print(__doc__)
        return 0
    command = COMMANDS.get(argv[0])
    if not command:
        sys.exit(f"unknown command {argv[0]!r}; try --help")
    ensure_key()
    gateway = Gateway().open()
    command(gateway, argv[1:])
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
