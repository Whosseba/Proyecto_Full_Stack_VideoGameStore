"use client"

import { useState } from "react"
import { useUser } from "../contexts/UserContext"
import "../styles/Perfil.css"

export default function Perfil() {
  const { user, setUser } = useUser()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(
    user || {
      nombre: "",
      email: "",
      telefono: "",
      direccion: "",
      ciudad: "",
      codigoPostal: "",
      foto: null,
    },
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          foto: reader.result,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    setUser(formData)
    setIsEditing(false)
  }

  const handleEdit = () => {
    setFormData(
      user || {
        nombre: "",
        email: "",
        telefono: "",
        direccion: "",
        ciudad: "",
        codigoPostal: "",
        foto: null,
      },
    )
    setIsEditing(true)
  }

  if (!user && !isEditing) {
    return (
      <div className="perfil-container">
        <div className="perfil-empty">
          <div className="empty-icon">👤</div>
          <h1>Mi Perfil</h1>
          <p>No hay datos de perfil guardados.</p>
          <button onClick={handleEdit} className="btn-primary">
            Completar Perfil
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="perfil-container">
      {!isEditing ? (
        <div className="perfil-view animate-in">
          <div className="perfil-header-with-image">
            <div className="profile-image-section">
              {user?.foto ? (
                <img src={user.foto || "/placeholder.svg"} alt="Foto de perfil" className="profile-image" />
              ) : (
                <div className="profile-image-empty">👤</div>
              )}
            </div>
            <div className="header-content">
              <h1>{user?.nombre || "Mi Perfil"}</h1>
              <p className="header-subtitle">Información de tu cuenta</p>
            </div>
            <button onClick={handleEdit} className="btn-primary">
              Editar Perfil
            </button>
          </div>

          <div className="perfil-data">
            <div className="perfil-section animate-slide">
              <div className="section-header">
                <h2>Información Personal</h2>
                <div className="section-line"></div>
              </div>
              <div className="info-grid">
                <div className="info-item">
                  <label>Nombre</label>
                  <p>{user?.nombre || "No completado"}</p>
                </div>
                <div className="info-item">
                  <label>Email</label>
                  <p>{user?.email || "No completado"}</p>
                </div>
                <div className="info-item">
                  <label>Teléfono</label>
                  <p>{user?.telefono || "No completado"}</p>
                </div>
              </div>
            </div>

            <div className="perfil-section animate-slide" style={{ animationDelay: "0.1s" }}>
              <div className="section-header">
                <h2>Dirección</h2>
                <div className="section-line"></div>
              </div>
              <div className="info-grid">
                <div className="info-item full-width">
                  <label>Dirección</label>
                  <p>{user?.direccion || "No completado"}</p>
                </div>
                <div className="info-item">
                  <label>Ciudad</label>
                  <p>{user?.ciudad || "No completado"}</p>
                </div>
                <div className="info-item">
                  <label>Código Postal</label>
                  <p>{user?.codigoPostal || "No completado"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="perfil-edit animate-in">
          <div className="edit-header">
            <h1>Editar Perfil</h1>
            <p className="edit-subtitle">Actualiza tu información personal</p>
          </div>
          <form onSubmit={handleSave}>
            <div className="form-section animate-slide">
              <div className="section-header">
                <h2>Foto de Perfil</h2>
                <div className="section-line"></div>
              </div>
              <div className="image-upload-container">
                <div className="image-preview">
                  {formData.foto ? (
                    <img src={formData.foto || "/placeholder.svg"} alt="Preview" className="profile-image-edit" />
                  ) : (
                    <div className="image-placeholder">📸</div>
                  )}
                </div>
                <div className="upload-input-wrapper">
                  <input type="file" id="foto" accept="image/*" onChange={handleImageUpload} className="file-input" />
                  <label htmlFor="foto" className="upload-label">
                    Seleccionar Foto
                  </label>
                  <p className="upload-hint">PNG, JPG o GIF (máx. 5MB)</p>
                </div>
              </div>
            </div>

            <div className="form-section animate-slide" style={{ animationDelay: "0.1s" }}>
              <div className="section-header">
                <h2>Información Personal</h2>
                <div className="section-line"></div>
              </div>
              <div className="form-group">
                <label htmlFor="nombre">Nombre Completo</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre completo"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div className="form-section animate-slide" style={{ animationDelay: "0.2s" }}>
              <div className="section-header">
                <h2>Dirección</h2>
                <div className="section-line"></div>
              </div>
              <div className="form-group full-width">
                <label htmlFor="direccion">Dirección</label>
                <input
                  type="text"
                  id="direccion"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                  placeholder="Calle y número"
                />
              </div>

              <div className="form-group">
                <label htmlFor="ciudad">Ciudad</label>
                <input
                  type="text"
                  id="ciudad"
                  name="ciudad"
                  value={formData.ciudad}
                  onChange={handleChange}
                  placeholder="Tu ciudad"
                />
              </div>

              <div className="form-group">
                <label htmlFor="codigoPostal">Código Postal</label>
                <input
                  type="text"
                  id="codigoPostal"
                  name="codigoPostal"
                  value={formData.codigoPostal}
                  onChange={handleChange}
                  placeholder="12345"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                Guardar Cambios
              </button>
              <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
