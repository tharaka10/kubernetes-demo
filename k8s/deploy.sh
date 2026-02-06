set -e

NAME="kubernetes-demo-api"
USERNAME="tharaka2000"
IMAGE="$USERNAME/$NAME:latest"

echo "Building Docker image..."
docker push $IMAGE

echo "Applying kubernetes manifests..."
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

echo "Getting pods..."
kubectl get pods

echo "Getting services..."
kubectl get services

echo "Fetching the main service"
kubectl get services $NAME-service