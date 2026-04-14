# Server Deployment Guide

This guide assumes:

- You upload the whole project folder to the server
- You do not need a domain name
- You want to access the site by server IP and port

## 1. Connect to the server

```bash
ssh root@YOUR_SERVER_IP
```

If you use another user:

```bash
ssh your_user@YOUR_SERVER_IP
```

## 2. Install Docker and Docker Compose plugin

For Ubuntu or Debian:

```bash
apt update
apt install -y docker.io docker-compose-plugin
systemctl enable docker
systemctl start docker
```

Check installation:

```bash
docker --version
docker compose version
```

## 3. Upload the project

Recommended target path:

```bash
/opt/runpu-portfolio
```

After upload, the folder should contain files like:

- `Dockerfile`
- `docker-compose.yml`
- `package.json`
- `src/`
- `assets/`
- `docker/`

## 4. Enter the project directory

```bash
cd /opt/runpu-portfolio
```

## 5. Start the container

```bash
docker compose up --build -d
```

## 6. Check whether the service is running

```bash
docker compose ps
docker compose logs --tail=100
```

If everything is correct, the portfolio will be available at:

```text
http://YOUR_SERVER_IP:8080
```

## 7. Open the server firewall if needed

If the server uses UFW:

```bash
ufw allow 8080/tcp
ufw reload
```

## 8. Common maintenance commands

Restart:

```bash
docker compose restart
```

Stop:

```bash
docker compose down
```

Rebuild after you upload new code:

```bash
docker compose down
docker compose up --build -d
```

View live logs:

```bash
docker compose logs -f
```

## 9. If port 8080 is already occupied

Edit `docker-compose.yml` and change:

```yaml
ports:
  - "8080:80"
```

to something like:

```yaml
ports:
  - "3000:80"
```

Then start again:

```bash
docker compose up --build -d
```

Access it with:

```text
http://YOUR_SERVER_IP:3000
```
