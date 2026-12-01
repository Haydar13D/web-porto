# Infrastructure as Code (Terraform) — Proxmox VE + Cloudflare

Folder ini mendefinisikan infrastruktur **Ask Haydar AI** secara deklaratif:
- **Proxmox VE VM** (`bpg/proxmox`): Clone Ubuntu Cloud-Init template (2 vCPU, 4GB RAM) sebagai Docker host.
- **Cloudflare DNS** (`cloudflare/cloudflare`): Mengarahkan subdomain `ai.<domain>.my.id` ke Cloudflare Tunnel (`zero exposed ports`).

## Cara Pakai
```bash
cd infra
terraform init
terraform plan -var-file="secrets.tfvars"
terraform apply -var-file="secrets.tfvars"
```
> Jangan pernah commit file `secrets.tfvars` atau `terraform.tfstate` ke Git.
