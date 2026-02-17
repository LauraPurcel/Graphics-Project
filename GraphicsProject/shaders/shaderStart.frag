#version 410 core

in vec3 fNormalEye;
in vec3 fPosEye;
in vec2 fTexCoords;
in vec4 fPosLightSpace;

out vec4 fColor;

uniform vec3 lightDir;     
uniform vec3 lightColor;

uniform vec3 lightPos;    
uniform vec3 pointLightColor;

uniform sampler2D shadowMap;
uniform sampler2D diffuseTexture;
uniform sampler2D specularTexture;

const float ambientStrength = 0.2;
const float specularStrength = 0.5;
const float shininess = 32.0;

float computeShadow()
{
    vec3 projCoords = fPosLightSpace.xyz / fPosLightSpace.w;
    projCoords = projCoords * 0.5 + 0.5;
    
    if (projCoords.z > 1.0) return 0.0;
    
    float closestDepth = texture(shadowMap, projCoords.xy).r;
    float currentDepth = projCoords.z;
    float bias = 0.005;
    
    return currentDepth - bias > closestDepth ? 1.0 : 0.0;
}

void main()
{
    vec3 normal = normalize(fNormalEye);
    vec3 viewDir = normalize(-fPosEye);
    
    vec3 diffTex = texture(diffuseTexture, fTexCoords).rgb;
    vec3 specTex = texture(specularTexture, fTexCoords).rgb;
    
 
    vec3 lightDirN = normalize(lightDir);
    float diff = max(dot(normal, lightDirN), 0.0);
    vec3 reflectDir = reflect(-lightDirN, normal);
    float spec = pow(max(dot(viewDir, reflectDir), 0.0), shininess);
    float shadow = computeShadow();
    
    vec3 dirLight = (ambientStrength * lightColor * diffTex) + 
                    (1.0 - shadow) * (diff * lightColor * diffTex + spec * lightColor * specTex);
    

    vec3 lightVec = lightPos - fPosEye;
    float dist = length(lightVec);
    vec3 lightDirP = normalize(lightVec);
    
  
    float attenuation = 1.0 / (1.0 + 0.1 * dist + 0.01 * (dist * dist));
    float diffP = max(dot(normal, lightDirP), 0.0);
    vec3 reflectDirP = reflect(-lightDirP, normal);
    float specP = pow(max(dot(viewDir, reflectDirP), 0.0), shininess);
    
    vec3 pointLight = (diffP * pointLightColor * diffTex + specP * pointLightColor * specTex) * attenuation;

    vec3 color = clamp(dirLight + pointLight, 0.0, 1.0);

    float fragmentDist = length(fPosEye);
    float fogFactor = exp(-pow(fragmentDist * 0.002, 2.0));
    color = mix(vec3(0.5), color, clamp(fogFactor, 0.0, 1.0));
    
    fColor = vec4(color, 1.0);
}