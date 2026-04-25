# =============================================================================
# Terraform Root Configuration — TEARDOWN
# =============================================================================
# psychedelic-safari migrated to Vercel 2026-04-25.
# This file is intentionally empty: removing all module + resource blocks
# triggers `terraform destroy` of the entire AWS stack via CI on merge.
#
# Cloudflare DNS records (apex + www) were already migrated into
# psychadelics-ai/aws-shared-config:dns.tf and are NOT managed here, so
# this destroy will not touch them.
#
# After CI applies this destroy, a follow-up commit deletes this file
# along with the rest of `terraform/` and the AWS-related GitHub workflows.
# =============================================================================

terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket  = "psychedelic-safari-tf-state-us-east-2"
    key     = "production/terraform.tfstate"
    region  = "us-east-2"
    encrypt = true
  }
}

provider "aws" {
  region = var.aws_region
}
