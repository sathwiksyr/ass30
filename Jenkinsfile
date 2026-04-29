pipeline {
    agent any

    stages {
        stage('Clone repo') {
            steps {
                checkout scm
            }
        }

        stage('Build docker images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Run containers') {
            steps {
                sh 'docker compose up -d'
            }
        }
    }
}

