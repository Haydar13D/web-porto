variable "proxmox_endpoint" {
  description = "Proxmox VE API URL (e.g., https://192.168.1.10:8006/)"
  type        = string
}

variable "proxmox_api_token" {
  description = "Proxmox VE API Token (user@pam!token=secret)"
  type        = string
  sensitive   = true
}

variable "proxmox_insecure" {
  description = "Skip TLS verification for self-signed Proxmox cert"
  type        = bool
  default     = true
}

variable "proxmox_node" {
  description = "Target Proxmox node name"
  type        = string
  default     = "pve"
}

variable "vm_name" {
  type    = string
  default = "ask-haydar-ai-vm"
}

variable "vm_id" {
  type    = number
  default = 210
}

variable "template_vm_id" {
  description = "Ubuntu 24.04 Cloud-Init template VM ID in Proxmox"
  type        = number
  default     = 9000
}

variable "vm_ip_cidr" {
  description = "Static IP/CIDR for the Docker host VM"
  type        = string
  default     = "192.168.1.210/24"
}

variable "vm_gateway" {
  type    = string
  default = "192.168.1.1"
}

variable "cloudflare_api_token" {
  type      = string
  sensitive = true
}

variable "cloudflare_zone_id" {
  type = string
}

variable "cloudflare_tunnel_id" {
  type = string
}

variable "subdomain" {
  description = "Public subdomain (e.g., ai -> ai.haydar.my.id)"
  type        = string
  default     = "ai"
}
