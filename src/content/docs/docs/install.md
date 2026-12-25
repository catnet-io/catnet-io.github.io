---
title: Install CatNet
description: Install, verify, update, and remove the CatNet command line and terminal UI.
---

CatNet runs on Linux, macOS, and Windows, on x86-64 and ARM64. You do not need administrator rights to
run it.

On Linux and macOS, CatNet uses the system's `ping` command. Most systems have it, but minimal
containers may not. On Debian and Ubuntu, install it with `sudo apt install iputils-ping`.

## Homebrew

```sh
brew install catnet-io/tap/catnet       # command line
brew install catnet-io/tap/catnet-tui   # terminal UI
```

## Scoop

```powershell
scoop bucket add catnet https://github.com/catnet-io/scoop-bucket
scoop install catnet       # command line
scoop install catnet-tui   # terminal UI
```

## Download

1. Get the file for your system from the [install page](/install/).
2. Compute its SHA-256 checksum and compare it with the one on that page:

   ```sh
   sha256sum catnet_Linux_x86_64.tar.gz                    # Linux
   shasum -a 256 catnet_Darwin_arm64.tar.gz                # macOS
   ```

   ```powershell
   Get-FileHash catnet_Windows_x86_64.zip                  # Windows
   ```

3. Extract the file and move the program to a folder in your `PATH`.
4. Check that it runs with `catnet version`.

### If macOS or Windows blocks the program

The programs are not signed yet. After you verify the checksum:

- **macOS:** run `xattr -d com.apple.quarantine /path/to/catnet`.
- **Windows:** in the SmartScreen window, choose **More info**, then **Run anyway**.

## Go

With [Go](https://go.dev/dl/) 1.26 or later:

```sh
go install github.com/catnet-io/catnet/cmd/catnet@latest
go install github.com/catnet-io/tui/cmd/catnet-tui@latest
```

A copy of `catnet` installed this way reports its version as `dev`.

## Test the next version

Release candidates come out before a final version so that people can try them. When there is one, its
commands and files are on the [install page](/install/), with the same ways to install as the final version.

In Homebrew and Scoop, the package is `catnet-beta`. It has the same command as `catnet`, so remove one
before you install the other:

```sh
brew uninstall catnet
brew install catnet-io/tap/catnet-beta
```

```powershell
scoop uninstall catnet
scoop install catnet-beta
```

`catnet-beta` moves to the final version when that comes out, and then to the next candidate. `catnet` and
`@latest` never install a candidate.

## Shell completion

`catnet completion` prints a completion script for Bash, Zsh, Fish, or PowerShell. For Bash:

```sh
mkdir -p ~/.local/share/bash-completion/completions
catnet completion bash > ~/.local/share/bash-completion/completions/catnet
```

Run `catnet completion zsh --help` (or `fish`, `powershell`) for the steps in other shells.

## Update and remove

| Installed with | Update | Remove |
| --- | --- | --- |
| Homebrew | `brew upgrade catnet` | `brew uninstall catnet` |
| Scoop | `scoop update catnet` | `scoop uninstall catnet` |
| Go | Run `go install` again | Delete `catnet` from `$(go env GOPATH)/bin` |
| Download | Replace the file | Delete the file |

CatNet creates no configuration files. The only files it writes are the ones you name with `--output`.
