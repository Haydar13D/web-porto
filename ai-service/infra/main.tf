terraform {
  required_version = ">= 1.6.0"

  required_providers {
    proxmox = {
      source  = "bpg/proxmox"
      version = "~> 0.66"
    }
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.40"
    }
  }
}

provider "proxmox" {
  endpoint  = var.proxmox_endpoint
  api_token = var.proxmox_api_token
  insecure  = var.proxmox_insecure
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

# Provision Docker Host VM on Proxmox VE (from Ubuntu Cloud-Init template)
resource "proxmox_virtual_environment_vm" "ai_host" {
  name      = var.vm_name
  node_name = var.proxmox_node
  vm_id     = var.vm_id

  clone {
    vm_id = var.template_vm_id
  }

  cpu {
    cores = 2
    type  = "host"
  }

  memory {
    dedicated = 4096
  }

  network_device {
    bridge = "vmbr0"
  }

  initialization {
    ip_config {
      ipv4 {
        address = var.vm_ip_cidr
        gateway = var.vm_gateway
      }
    }
  }
}

# Expose Ask Haydar AI publicly via Cloudflare Tunnel DNS CNAME
resource "cloudflare_record" "ai_subdomain" {
  zone_id = var.cloudflare_zone_id
  name    = var.subdomain
  content = "${var.cloudflare_tunnel_id}.cfargotunnel.com"
  type    = "CNAME"
  proxied = true
  comment = "Managed by Terraform — Ask Haydar AI on Proxmox Homelab"
}
