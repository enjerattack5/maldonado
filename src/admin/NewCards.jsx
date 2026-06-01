import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/conectarAxios";

export function NewCard() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: "", descripcion: "", precio: "", categoria: ""
  });
  const [imagen, setImagen] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleImagen = e => {
    const file = e.target.files[0];
    setImagen(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('nombre', form.nombre);
      formData.append('descripcion', form.descripcion);
      formData.append('precio', form.precio);
      formData.append('categoria', form.categoria);
      if (imagen) formData.append('imagen', imagen);

      await api.post('/comida/create', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert("Producto guardado");
      navigate("/admin");
    } catch (error) {
      console.log(error);
      alert("Error al guardar producto");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white w-[450px] rounded-2xl p-6 relative shadow-2xl">

        <button onClick={() => navigate("/admin")}
          className="absolute top-4 right-4 text-gray-500 hover:text-black text-3xl">×</button>

        <h2 className="text-4xl font-bold mb-6">Agregar Producto</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>

          <div>
            <label className="block font-semibold mb-2">Nombre *</label>
            <input type="text" name="nombre" value={form.nombre}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label className="block font-semibold mb-2">Descripción</label>
            <textarea rows="3" name="descripcion" value={form.descripcion}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label className="block font-semibold mb-2">Precio *</label>
            <input type="number" name="precio" value={form.precio}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label className="block font-semibold mb-2">Categoría *</label>
            <select name="categoria" value={form.categoria} onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Seleccionar categoría</option>
              <option value="Exotico">Exotico</option>
              <option value="caseros">Caseros</option>
              <option value="gourmet">Gourmet</option>
              <option value="bebidas">Bebidas</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Imagen</label>
            <input type="file" accept="image/*" onChange={handleImagen}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none" />
            {preview && <img src={preview} className="mt-3 w-full h-40 object-cover rounded-xl" />}
          </div>

          <button type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition">
            Guardar Producto
          </button>

        </form>
      </div>
    </div>
  );
}