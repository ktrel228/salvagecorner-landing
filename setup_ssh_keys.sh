#!/bin/bash

# SSH Key Setup Script for Salvage Corner Deployment
# This script will copy your SSH key to the staging servers

echo "====================================="
echo "SSH Key Setup for Staging Servers"
echo "====================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Server details
KTRELSERVER_IP="100.115.31.87"
KTRELLINUX_IP="100.85.162.43"
KTRELSERVER_USER="ktrelserver"
KTRELLINUX_USER="ktrellinux"

# Check if SSH key exists
if [ ! -f ~/.ssh/id_rsa.pub ]; then
    echo -e "${RED}Error: SSH key not found at ~/.ssh/id_rsa.pub${NC}"
    echo "Would you like to generate one? (y/n)"
    read -r generate
    if [ "$generate" = "y" ]; then
        ssh-keygen -t rsa -b 4096 -C "kouaz@salvagecorner.com"
    else
        echo "Cannot continue without SSH key"
        exit 1
    fi
fi

echo -e "${GREEN}SSH key found:${NC}"
cat ~/.ssh/id_rsa.pub
echo ""
echo "----------------------------------------"

# Function to copy SSH key to server
copy_key_to_server() {
    local server_name=$1
    local server_ip=$2
    local server_user=$3

    echo ""
    echo -e "${YELLOW}Setting up SSH for $server_name ($server_ip)...${NC}"
    echo "You will be prompted for the password for user '$server_user'"
    echo ""

    # Use ssh-copy-id to copy the key
    ssh-copy-id -i ~/.ssh/id_rsa.pub $server_user@$server_ip

    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ SSH key successfully copied to $server_name${NC}"

        # Test the connection
        echo "Testing passwordless SSH..."
        ssh -o BatchMode=yes -o ConnectTimeout=5 $server_user@$server_ip "echo '✓ SSH connection successful'" 2>/dev/null

        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓ Passwordless SSH confirmed for $server_name${NC}"
            return 0
        else
            echo -e "${YELLOW}⚠ Key copied but passwordless SSH not working yet${NC}"
            return 1
        fi
    else
        echo -e "${RED}✗ Failed to copy SSH key to $server_name${NC}"
        return 1
    fi
}

# Main execution
echo "This script will set up SSH keys for:"
echo "1. ktrelserver ($KTRELSERVER_IP)"
echo "2. ktrellinux ($KTRELLINUX_IP)"
echo ""
echo "Choose an option:"
echo "1) Setup both servers"
echo "2) Setup ktrelserver only"
echo "3) Setup ktrellinux only"
echo "4) Test existing SSH connections"
echo ""
echo -n "Enter option (1-4): "
read -r option

case $option in
    1)
        copy_key_to_server "ktrelserver" "$KTRELSERVER_IP" "$KTRELSERVER_USER"
        copy_key_to_server "ktrellinux" "$KTRELLINUX_IP" "$KTRELLINUX_USER"
        ;;
    2)
        copy_key_to_server "ktrelserver" "$KTRELSERVER_IP" "$KTRELSERVER_USER"
        ;;
    3)
        copy_key_to_server "ktrellinux" "$KTRELLINUX_IP" "$KTRELLINUX_USER"
        ;;
    4)
        echo ""
        echo "Testing SSH connections..."
        echo ""

        echo -n "ktrelserver ($KTRELSERVER_IP): "
        ssh -o BatchMode=yes -o ConnectTimeout=5 $KTRELSERVER_USER@$KTRELSERVER_IP "echo 'Connected'" 2>/dev/null
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓ Working${NC}"
        else
            echo -e "${RED}✗ Not working${NC}"
        fi

        echo -n "ktrellinux ($KTRELLINUX_IP): "
        ssh -o BatchMode=yes -o ConnectTimeout=5 $KTRELLINUX_USER@$KTRELLINUX_IP "echo 'Connected'" 2>/dev/null
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓ Working${NC}"
        else
            echo -e "${RED}✗ Not working${NC}"
        fi
        ;;
    *)
        echo "Invalid option"
        exit 1
        ;;
esac

echo ""
echo "====================================="
echo "SSH Key Setup Complete"
echo "====================================="
echo ""
echo "Next steps:"
echo "1. If SSH is working, you can now deploy using: ./deploy_to_server.sh"
echo "2. The servers will be accessible at:"
echo "   - ssh $KTRELSERVER_USER@$KTRELSERVER_IP (or ssh ktrelserver)"
echo "   - ssh $KTRELLINUX_USER@$KTRELLINUX_IP (or ssh ktrellinux)"