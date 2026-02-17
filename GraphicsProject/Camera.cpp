#include "Camera.hpp"

namespace gps {

    //Camera constructor
    Camera::Camera(glm::vec3 cameraPosition, glm::vec3 cameraTarget, glm::vec3 cameraUp) {
        //TODO
        this->cameraPosition = cameraPosition;
        this->cameraTarget = cameraTarget;
        this->cameraUpDirection = cameraUp;
        
    }

    //return the view matrix, using the glm::lookAt() function
    glm::mat4 Camera::getViewMatrix() {
        //TODO

        return glm::lookAt(cameraPosition, cameraTarget, this->cameraUpDirection);
    }

    //update the camera internal parameters following a camera move event
    void Camera::move(MOVE_DIRECTION direction, float speed) {
        glm::vec3 front = glm::normalize(cameraTarget - cameraPosition);
        glm::vec3 right = glm::normalize(glm::cross(front, cameraUpDirection));
        if (direction == MOVE_FORWARD)
            cameraPosition += front * speed;
        if (direction == MOVE_BACKWARD)
            cameraPosition -= front * speed;
        if (direction == MOVE_RIGHT)
            cameraPosition += right * speed;
        if (direction == MOVE_LEFT)
            cameraPosition -= right * speed;
        if (direction == MOVE_UP)
            cameraPosition.y += speed;
        if (direction == MOVE_DOWN)
            cameraPosition.y -= speed;
               
        cameraTarget = cameraPosition + front;
    }

    //update the camera internal parameters following a camera rotate event
    //yaw - camera rotation around the y axis
    //pitch - camera rotation around the x axis
    void Camera::rotate(float pitch, float yaw) {
        glm::vec3 front;
        front.x = cos(glm::radians(pitch)) * sin(glm::radians(yaw));
        front.y = sin(glm::radians(pitch));
        front.z = -cos(glm::radians(pitch)) * cos(glm::radians(yaw));

        front = glm::normalize(front);
        cameraTarget = cameraPosition + front;
    }

  
}
