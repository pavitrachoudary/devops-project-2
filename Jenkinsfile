pipeline {
    agent any

    environment {
        IMAGE_NAME = "my-app-2"
        CONTAINER_NAME = "my-app-2-container"
    }

    stages {

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker stop $CONTAINER_NAME || true'
                sh 'docker rm $CONTAINER_NAME || true'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d -p 3001:3000 --name $CONTAINER_NAME $IMAGE_NAME'
            }
        }
    }
}