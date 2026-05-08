import { useState, useEffect } from 'react'
import './StudentForm.css'

function StudentForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    codigo: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [students, setStudents] = useState([])
  const [activeTab, setActiveTab] = useState('form')

  // Cargar datos del localStorage al montar
  useEffect(() => {
    const savedStudents = localStorage.getItem('students')
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents))
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Crear objeto de alumno con ID único
    const newStudent = {
      id: Date.now(),
      ...formData,
      fecha: new Date().toLocaleDateString()
    }
    
    // Agregar a la lista y guardar en localStorage
    const updatedStudents = [...students, newStudent]
    setStudents(updatedStudents)
    localStorage.setItem('students', JSON.stringify(updatedStudents))
    
    console.log('Alumno guardado:', newStudent)
    setSubmitted(true)
    
    // Reiniciar el formulario después de 2 segundos
    setTimeout(() => {
      setFormData({ nombre: '', apellido: '', codigo: '' })
      setSubmitted(false)
    }, 2000)
  }

  const handleDelete = (id) => {
    const updatedStudents = students.filter(student => student.id !== id)
    setStudents(updatedStudents)
    localStorage.setItem('students', JSON.stringify(updatedStudents))
  }

  const handleClearAll = () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar todos los registros?')) {
      setStudents([])
      localStorage.removeItem('students')
    }
  }

  return (
    <div className="student-form-wrapper">
      <div className="student-form-container">
        <h1>📚 Sistema de Registro de Alumnos</h1>
        
        <div className="tab-buttons">
          <button 
            className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
            onClick={() => setActiveTab('form')}
          >
            ➕ Registrar Alumno
          </button>
          <button 
            className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            📋 Ver Registros ({students.length})
          </button>
        </div>

        {activeTab === 'form' ? (
          <>
            {submitted ? (
              <div className="success-message">
                <span className="checkmark">✓</span>
                <p>Alumno registrado exitosamente: <strong>{formData.nombre} {formData.apellido}</strong></p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="student-form">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre:</label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Ingresa el nombre"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="apellido">Apellido:</label>
                  <input
                    type="text"
                    id="apellido"
                    name="apellido"
                    value={formData.apellido}
                    onChange={handleChange}
                    required
                    placeholder="Ingresa el apellido"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="codigo">Código:</label>
                  <input
                    type="text"
                    id="codigo"
                    name="codigo"
                    value={formData.codigo}
                    onChange={handleChange}
                    required
                    placeholder="Ingresa el código"
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Registrar Alumno
                </button>
              </form>
            )}
          </>
        ) : (
          <div className="students-list-container">
            {students.length > 0 ? (
              <>
                <div className="students-table">
                  <div className="table-header">
                    <div className="col col-nombre">Nombre</div>
                    <div className="col col-apellido">Apellido</div>
                    <div className="col col-codigo">Código</div>
                    <div className="col col-fecha">Fecha Registro</div>
                    <div className="col col-acciones">Acciones</div>
                  </div>
                  {students.map((student) => (
                    <div key={student.id} className="table-row">
                      <div className="col col-nombre">{student.nombre}</div>
                      <div className="col col-apellido">{student.apellido}</div>
                      <div className="col col-codigo">{student.codigo}</div>
                      <div className="col col-fecha">{student.fecha}</div>
                      <div className="col col-acciones">
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(student.id)}
                          title="Eliminar"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="clear-all-btn" onClick={handleClearAll}>
                  Eliminar todos los registros
                </button>
              </>
            ) : (
              <div className="empty-state">
                <p>📭 No hay alumnos registrados aún</p>
                <p className="small-text">Registra tu primer alumno para comenzar</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentForm
