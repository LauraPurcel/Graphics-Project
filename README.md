# 3D Interactive Urban Environment: Photorealistic Rendering with OpenGL

### Project Overview
This project involves the development of a complex, interactive 3D urban scene rendered using the OpenGL library. The primary objective was to create an expansive 90m x 90m environment that integrates diverse architectural structures—such as modern apartment blocks, residential housing, and a hospital—alongside dynamic animated elements like wind turbines. The project focuses on real-time rendering techniques to achieve high visual fidelity and atmospheric depth through CPU-GPU interaction.

---

### Technical Rendering Pipeline

#### Advanced Lighting and Shading
* **Dual Lighting System**: The scene utilizes a combination of a global directional light source (simulating moonlight) and a local point light (located at the street lamp) to create a realistic urban atmosphere.
* **Phong Shading**: Shading is calculated within the Fragment Shader to ensure per-pixel photorealism, handling ambient, diffuse, and specular components for all light sources.
* **Shadow Mapping**: Real-time shadows are implemented using high-resolution (2048x2048) depth maps. The system calculates shadows for the directional light using an orthographic projection and depth buffer comparisons.
* **Attenuation Logic**: Local point lights implement physical distance attenuation: `1.0 / (1.0 + 0.1 * dist + 0.01 * (dist * dist))`.

![Shadow Mapping and Lighting Effects](resources/shadow_lighting.png)

#### Atmospheric and Visual Effects
* **Exponential Fog**: Depth and spatial context are enhanced through a distance-based fog function (exponential squared), which progressively blurs the horizon relative to the camera's position: `exp(-pow(dist * density, 2.0))`.
* **Complex Object Animation**: Wind turbine blades rotate continuously using a frame-independent rotation factor. A Translate-Rotate-Translate transformation matrix ensures smooth rotation around the specific propeller pivot point.
* **Visualization Modes**: The engine supports three distinct rendering modes (Solid, Wireframe, and Point) to allow for detailed inspection of the underlying polygon geometry.

![Urban Scene Overview](resources/urban_overview.png)

---

### Navigation and Controls

The project implements a First-Person navigation system with the following keyboard and mouse bindings:

| Key / Input | Action |
| :--- | :--- |
| **W / S** | Move Forward / Backward |
| **A / D** | Move Left / Right |
| **R / F** | Move Up / Down |
| **Mouse Move** | Rotate Camera (Pitch and Yaw) |
| **Scroll Wheel** | Field of View (Zoom) Control |
| **1 / 2 / 3** | Switch Rendering Mode (Solid / Wireframe / Point) |
| **J / L** | Rotate Directional Light Source |
| **M** | Toggle Shadow Depth Map Visualization |
| **Q / E** | Rotate Scene around Y-axis |

![Navigation and Interaction Examples](resources/navigation_demo.png)

---

### Software Architecture

#### Modular Class Hierarchy
* **Model3D**: Manages complex assets, encapsulating the logic for loading geometric data from .obj files.
* **Camera**: Defines the viewing system, calculating the View Matrix based on position and orientation angles.
* **Shader**: Controls the programmable pipeline, managing the compilation and link-editing of GLSL (version 410) shaders.
* **SkyBox**: Renders the background using cubemap textures to provide spatial context.

#### Implementation Details
* **Language**: C++
* **Graphics API**: OpenGL 4.1
* **Libraries**: GLFW (Window management), GLM (Mathematics and transformations), GLEW/OpenGL Core (Function loading).
* **FBO Integration**: Use of Framebuffer Objects for shadow map generation and depth testing.

---

### Conclusion and Future Developments
The project successfully integrates real-time shadow mapping, per-pixel lighting, and adaptive atmospheric effects. Future enhancements will focus on:
* Implementing shadows for multiple point light sources via perspective projection.
* Optimizing performance using the OpenGL programmable pipeline and instanced rendering.
* Adding dynamic weather effects such as rain and snow using particle systems.
