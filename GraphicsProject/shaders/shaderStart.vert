#version 410 core

layout(location = 0) in vec3 vPosition;
layout(location = 1) in vec3 vNormal;
layout(location = 2) in vec2 vTexCoords;

out vec3 fNormalEye;
out vec3 fPosEye;
out vec2 fTexCoords;
out vec4 fPosLightSpace;

uniform mat4 model;
uniform mat4 view;
uniform mat4 projection;
uniform mat3 normalMatrix;
uniform mat4 lightSpaceTrMatrix;

void main()
{
    vec4 posWorld = model * vec4(vPosition, 1.0);
    vec4 posEye = view * posWorld;
    fPosEye = posEye.xyz;   
    fNormalEye = normalize(normalMatrix * vNormal);    
    fTexCoords = vTexCoords;
    fPosLightSpace = lightSpaceTrMatrix * posWorld;    
    gl_Position = projection * posEye;
}