#!/bin/bash

echo "🧼 Tearing down Cloud Computing Project resources..."

# Step 1: Delete all Kubernetes resources
echo "🗑️ Deleting Kubernetes deployments and services..."
kubectl delete -f k8s/

# Step 2: Optional - Remove local Docker images
echo "🧹 Removing local Docker images..."
docker rmi -f cloudcomputingproject-db cloudcomputingproject-web1 cloudcomputingproject-lb

# Step 3: Show final cluster state
echo "📉 Remaining Kubernetes pods/services (should be empty):"
kubectl get pods
kubectl get svc

echo "✅ Clean-up complete!"
