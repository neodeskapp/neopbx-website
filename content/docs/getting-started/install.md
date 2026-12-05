---
title: Install a development build
description: Build NeoPBX from a checkout and install it on Linux with Docker Compose.
order: 1
icon: install_desktop
related: /docs/getting-started/first-sign-in, /docs/development/ports
---

NeoPBX has no release yet. Use a development build to try the console, manage accounts and connect the server to Asterisk. You can also use the API and command line. Keep the build off real calls. Phone provisioning, the web caller and the apps are still to come. Single sign-on, directory sign-in, passkeys and mail are available. Built-in certificate management and backups from the console are still to come.

## Prepare a Linux host

Use Debian 12 or 13 or Ubuntu 22.04 or 24.04 on amd64 or arm64. Both containers use the host network. Free up the [ports used by NeoPBX](/docs/development/ports) before installing.

Build the images on a machine with Docker. The install host needs Docker Engine 25 or newer, the Compose plugin 2.24 or newer and curl. The installer offers to install missing tools. You can build the images on another Linux machine of the same architecture and copy the image tarballs and the checkout's install folder to the host.

## Build and save the images

Clone the product repository and enter the checkout.

```bash
git clone https://github.com/neodeskapp/neopbx.git
```

```bash
cd neopbx
```

Build the server image with the tag from the checkout.

```bash
docker build -f docker/Dockerfile -t "ghcr.io/neodeskapp/neopbx:$(cat VERSION)" .
```

In the same shell, get the matching Asterisk image. The script reuses a local copy, pulls the image or builds it from source.

```bash
asterisk=$(docker/asterisk/get.sh)
```

Create the output folder and save both images.

```bash
mkdir -p images
```

```bash
docker save -o images/server.tar "ghcr.io/neodeskapp/neopbx:$(cat VERSION)"
```

```bash
docker save -o images/asterisk.tar "$asterisk"
```

## Start NeoPBX

Run the installer from the checkout, or from the folder containing the copied install and images folders.

```bash
sudo install/install.sh --images-from images
```

The installer checks the host, loads the images and starts both containers. It puts the Compose file, settings and manager script in `/opt/neopbx` by default. It prints the console address and the location of the first owner's password file. Continue with [First sign-in](/docs/getting-started/first-sign-in).

## Put HTTPS in front of the console

Put a reverse proxy with HTTPS in front of the console before people sign in over the network. The server itself listens on HTTP. If the proxy runs on the same host, set these values in `/opt/neopbx/.env`.

```ini
NEOPBX_HOST=127.0.0.1
NEOPBX_TRUST_PROXY=loopback
```

Point the proxy to `http://127.0.0.1:3376` and pass WebSocket upgrades. Keep direct access to the console port within your test network. Apply the environment changes through the [manager script](/docs/server/docker-maintenance#apply-settings-and-updates).
