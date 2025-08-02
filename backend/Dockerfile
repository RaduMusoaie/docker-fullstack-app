FROM openjdk:17

WORKDIR /app

# Copy the prebuilt JAR into the image
COPY build/libs/*.jar app.jar

# Run the JAR
ENTRYPOINT ["java", "-jar", "app.jar"]