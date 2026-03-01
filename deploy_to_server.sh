#!/bin/bash

# Salvage Corner Web Deployment Script
# This script helps deploy the website to staging servers

echo "================================"
echo "Salvage Corner Deployment Script"
echo "================================"
echo ""

# Function to display SSH key setup instructions
setup_ssh() {
    echo "SSH Key Setup Required"
    echo "----------------------"
    echo ""
    echo "Your SSH public key needs to be added to the server."
    echo "Please follow these steps:"
    echo ""
    echo "1. Copy this SSH public key:"
    echo "----------------------------"
    cat ~/.ssh/id_rsa.pub
    echo ""
    echo "----------------------------"
    echo ""
    echo "2. Ask your server admin to add this key to:"
    echo "   - ktrelserver (100.115.31.87): /home/ktrelserver/.ssh/authorized_keys"
    echo "   - ktrellinux (100.85.162.43): /home/ktrellinux/.ssh/authorized_keys"
    echo ""
    echo "OR if you have the password, run these commands manually:"
    echo ""
    echo "   ssh-copy-id ktrelserver@100.115.31.87"
    echo "   ssh-copy-id ktrellinux@100.85.162.43"
    echo ""
}

# Function to test SSH connectivity
test_ssh() {
    local server=$1
    local ip=$2
    local user=$3

    echo "Testing SSH connection to $server ($ip)..."
    ssh -o ConnectTimeout=5 -o BatchMode=yes $user@$ip exit 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "✓ SSH connection successful to $server"
        return 0
    else
        echo "✗ SSH connection failed to $server"
        return 1
    fi
}

# Function to build the project
build_project() {
    echo "Building the project..."
    cd "/mnt/c/Users/kouaz/Desktop/PROJECTS/Salvage Corner Platform/salvagecorner-web"

    # Clean build
    rm -rf .next

    # Build the project
    npm run build

    if [ $? -eq 0 ]; then
        echo "✓ Build successful"
        return 0
    else
        echo "✗ Build failed"
        return 1
    fi
}

# Function to deploy to a server
deploy_to_server() {
    local server=$1
    local ip=$2
    local user=$3

    echo ""
    echo "Deploying to $server ($ip)..."
    echo "------------------------------"

    # Create deployment package
    echo "Creating deployment package..."
    tar -czf deploy.tar.gz .next package*.json public app next.config.ts tsconfig.json tailwind.config.ts postcss.config.mjs

    # Upload to server
    echo "Uploading to server..."
    scp deploy.tar.gz $user@$ip:~/salvagecorner-web.tar.gz

    if [ $? -ne 0 ]; then
        echo "✗ Upload failed"
        return 1
    fi

    # Install and run on server
    echo "Installing on server..."
    ssh $user@$ip << 'ENDSSH'
        # Create directory if it doesn't exist
        mkdir -p ~/salvagecorner-web
        cd ~/salvagecorner-web

        # Backup existing deployment
        if [ -d .next ]; then
            mv .next .next.backup
        fi

        # Extract new deployment
        tar -xzf ~/salvagecorner-web.tar.gz

        # Install dependencies
        npm install --production

        # Stop existing process if running
        pkill -f "next start" || true

        # Start the application
        nohup npm start > salvagecorner.log 2>&1 &

        echo "Application started. PID: $!"
        echo "Check logs at: ~/salvagecorner-web/salvagecorner.log"
ENDSSH

    # Clean up local package
    rm deploy.tar.gz

    echo "✓ Deployment complete to $server"
    echo "Access the site at: http://$ip:3000"
}

# Main deployment flow
main() {
    echo "Choose deployment option:"
    echo "1. Setup SSH keys (if not done yet)"
    echo "2. Test SSH connectivity"
    echo "3. Deploy to ktrelserver (100.115.31.87)"
    echo "4. Deploy to ktrellinux (100.85.162.43)"
    echo "5. Deploy to both servers"
    echo "6. Build only (no deployment)"
    echo ""
    echo -n "Enter option (1-6): "
    read option

    case $option in
        1)
            setup_ssh
            ;;
        2)
            test_ssh "ktrelserver" "100.115.31.87" "ktrelserver"
            test_ssh "ktrellinux" "100.85.162.43" "ktrellinux"
            ;;
        3)
            if test_ssh "ktrelserver" "100.115.31.87" "ktrelserver"; then
                build_project && deploy_to_server "ktrelserver" "100.115.31.87" "ktrelserver"
            else
                echo "Please setup SSH first (option 1)"
            fi
            ;;
        4)
            if test_ssh "ktrellinux" "100.85.162.43" "ktrellinux"; then
                build_project && deploy_to_server "ktrellinux" "100.85.162.43" "ktrellinux"
            else
                echo "Please setup SSH first (option 1)"
            fi
            ;;
        5)
            ktrel_ok=0
            linux_ok=0

            test_ssh "ktrelserver" "100.115.31.87" "ktrelserver" && ktrel_ok=1
            test_ssh "ktrellinux" "100.85.162.43" "ktrellinux" && linux_ok=1

            if [ $ktrel_ok -eq 0 ] && [ $linux_ok -eq 0 ]; then
                echo "No servers accessible. Please setup SSH first (option 1)"
            else
                build_project
                if [ $? -eq 0 ]; then
                    [ $ktrel_ok -eq 1 ] && deploy_to_server "ktrelserver" "100.115.31.87" "ktrelserver"
                    [ $linux_ok -eq 1 ] && deploy_to_server "ktrellinux" "100.85.162.43" "ktrellinux"
                fi
            fi
            ;;
        6)
            build_project
            ;;
        *)
            echo "Invalid option"
            ;;
    esac

    echo ""
    echo "================================"
    echo "Deployment script completed"
    echo "================================"
}

# Run main function
main