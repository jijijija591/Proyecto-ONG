# 📌 Documento de Alcance – Plataforma Virtual (Campus)

## 1. Descripción General

El presente proyecto tiene como objetivo desarrollar una **plataforma virtual de cursos online (Campus Virtual)** para la ONG, donde los usuarios podrán acceder a contenido educativo estructurado en cursos, módulos y lecciones.

La plataforma permitirá a la organización:

* Publicar cursos con contenido en video
* Gestionar usuarios (estudiantes y administradores)
* Monitorear el progreso de los estudiantes
* Centralizar la experiencia educativa en línea

La plataforma será un sistema independiente de la web institucional, pero compartirá el mismo dominio mediante un subdominio (ej: `campus.midominio.com`).

---

## 2. Objetivo del Proyecto

Desarrollar un sistema web que permita:

* A los estudiantes:

  * Acceder a cursos asignados
  * Visualizar contenido educativo (videos)
  * Llevar seguimiento de su progreso

* A los administradores:

  * Crear y gestionar cursos
  * Organizar contenido (módulos y lecciones)
  * Administrar usuarios

---

## 3. Alcance del MVP (Versión 1)

### ✔️ Funcionalidades Incluidas

#### 🔐 Autenticación

* Registro de usuarios (opcional según decisión)
* Inicio de sesión
* Control de acceso por roles

#### 👥 Roles de Usuario

* Administrador
* Estudiante

#### 📚 Gestión de Cursos

* Crear cursos (admin)
* Listar cursos
* Ver detalle de curso

#### 🧩 Módulos y Lecciones

* Crear módulos dentro de un curso
* Crear lecciones dentro de un módulo
* Estructura jerárquica:

  * Curso → Módulos → Lecciones

#### 🎥 Contenido en Video

* Asociación de videos a cada lección (mediante URL externa)
* Reproducción de video dentro de la plataforma

#### 📈 Progreso del Estudiante

* Marcar lecciones como completadas
* Guardar progreso por usuario
* Visualización de avance dentro del curso

#### 🧑‍💼 Panel de Administración

* CRUD de cursos
* CRUD de módulos
* CRUD de lecciones
* Gestión básica de usuarios

---

## 4. Funcionalidades Fuera de Alcance (Por ahora)

Estas funcionalidades NO serán desarrolladas en la primera versión:

* ❌ Pagos en línea
* ❌ Certificados automáticos
* ❌ Clases en vivo (streaming)
* ❌ Foros o comentarios
* ❌ Evaluaciones o exámenes
* ❌ App móvil
* ❌ Gamificación (puntos, rankings)
* ❌ Descarga de contenido offline

Estas podrán considerarse en futuras versiones.

---

## 5. Arquitectura del Sistema

El sistema estará dividido en tres componentes principales:

### 🌐 Web Institucional

* Tecnología: Astro + Tailwind
* Dominio: `midominio.com`
* Función: Información pública y acceso al campus

### 💻 Campus Virtual (Frontend)

* Tecnología: React / Next.js (por definir)
* Dominio: `campus.midominio.com`
* Función: Interfaz de usuario

### ⚙️ Backend (API)

* Tecnología: FastAPI / Node (por definir)
* Dominio: `api.midominio.com`
* Función: Lógica de negocio y acceso a datos

---

## 6. Modelo de Acceso

* El acceso al campus será mediante login
* Los usuarios tendrán permisos según su rol
* El contenido estará restringido a usuarios autenticados

---

## 7. Gestión de Contenido Multimedia

* Los videos NO se almacenarán directamente en el servidor del backend
* Se utilizará almacenamiento externo o plataformas de video (ej: Vimeo, S3, etc.)
* El sistema almacenará únicamente la URL del contenido

---

## 8. Integración con la Web Actual

* La web institucional incluirá un botón:
  👉 **“Campus Virtual”**
* Este redirigirá a:
  👉 `https://campus.midominio.com`

---

## 9. Supuestos del Proyecto

* Los usuarios tendrán acceso a internet
* La ONG proveerá el contenido educativo (videos)
* El sistema será utilizado inicialmente por un número moderado de usuarios
* El despliegue será en la nube

---

## 10. Restricciones

* Tiempo limitado para desarrollo del MVP
* Recursos técnicos del equipo
* Dependencia de servicios externos para almacenamiento de video

---

## 11. Criterios de Éxito

El proyecto se considerará exitoso si:

* Los usuarios pueden iniciar sesión correctamente
* Los estudiantes pueden acceder y consumir cursos
* El progreso se guarda correctamente
* Los administradores pueden gestionar contenido sin errores
* La plataforma es usable y estable

---

## 12. Futuras Iteraciones

En futuras versiones se podrá incluir:

* Sistema de pagos
* Certificaciones
* Evaluaciones
* Clases en vivo
* Aplicación móvil
* Reportes avanzados

---

## 13. Equipo de Desarrollo

Adriano Felipe Espinoza Marquez
Christian David Rodriguez Orbegozo
Fernando Kong Morales
Ian Villacorta Puente

---

## 14. Estado del Documento

Versión: 1.0
Estado: Inicial – Definición de MVP
Fecha: (28/03/2026)

---
