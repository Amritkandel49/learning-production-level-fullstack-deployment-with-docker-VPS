# Learn-by-doing: Production deploy with Docker, Compose and a VPS

This repository is a learning project: you'll take a simple React `client/` and Node `server/` from development to production using Docker, `docker compose`, and a VPS. The goal is to learn the concrete steps and best practices required to run a reliable production stack.

What you'll learn here:

- How to containerize frontend and backend for production use
- How to run the stack with `docker compose` in a production-like environment
- How to prepare the app for a VPS (secure, env-driven, and restartable)
- How to push the project to GitHub and deploy on a remote server

## Repo layout

- `client/` — React frontend (static build in production)
- `server/` — Node backend (serves API)
- `docker-compose.yml` — coordinates services

## Quick start (build & run locally, production style)

From the repo root run:

```bash
# build images and start services in detached mode
docker compose up -d --build

# follow logs for all services
docker compose logs -f

# stop and remove containers
docker compose down
```

Notes:

- Use `docker compose` (no hyphen) if Docker's Compose plugin is installed. `docker-compose` also works on some systems.
- Confirm ports in `docker-compose.yml` before exposing to the public internet.

## Production checklist (learning-by-doing tasks)

1. Create environment files (do NOT commit secrets)

   - Add a `.env.example` documenting required keys.
   - On the VPS create a `.env` with production values.

2. Build the client for production

```bash
cd client
npm install
npm run build
```

3. Make sure `server` serves the client build or serve the static build via a reverse proxy.

4. Start the full stack with `docker compose up -d --build` on the VPS.

5. Configure a reverse proxy (nginx / Caddy) for TLS and to route traffic to your containers.

6. Set up a simple process for zero-downtime deploys (pull, build, then `docker compose up -d --build`).

7. Logging & monitoring:

- Centralize logs (or use `docker compose logs` for simple setups).
- Add healthchecks in `docker-compose.yml` and restart policies.

## Commands you'll use on the VPS (Ubuntu example)

Install Docker and the Compose plugin:

```bash
sudo apt update
sudo apt install -y ca-certificates curl gnupg lsb-release
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" \
  | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo systemctl enable --now docker
```

Clone and run on the VPS:

```bash
git clone git@github.com:USERNAME/REPO.git
cd REPO
cp .env.example .env   # then edit with production values
docker compose up -d --build
```

## Tips & best practices for production

- Do not commit `.env` or secrets. Use `.env.example` to document variables.
- Use `restart: unless-stopped` or `restart: on-failure` for containers in `docker-compose.yml`.
- Put TLS termination in a reverse proxy (Caddy/Traefik/NGINX). Caddy can automatically provision TLS certificates.
- Limit container privileges and run as non-root inside containers when possible.
- Consider a simple CI pipeline (GitHub Actions) that builds and pushes images to a registry, then triggers a deploy on the VPS.

## Pushing to GitHub (learning flow)

1. Create a repo on GitHub (or use `gh repo create`).
2. Add and push the code:

```bash
git init
git add .
git commit -m "learning: production deploy with Docker and VPS"
git branch -M main
git remote add origin git@github.com:USERNAME/REPO.git
git push -u origin main
```

## Next learning tasks (pick one)

- Add a `.env.example` and minimal instructions — I'll add it for you.
- Add a GitHub Actions workflow to build & push images to a registry and optionally SSH deploy to your VPS.
- Add a sample `nginx` reverse-proxy config or a `Caddyfile` for automatic TLS.

Tell me which next task you want and I will add it to the repo and update the checklist.

