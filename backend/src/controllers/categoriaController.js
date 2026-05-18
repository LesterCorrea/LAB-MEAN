import Categoria from "../models/Categoria.js";

export const listarCategorias = async (req, res) => {
  const data = await Categoria.find();
  res.json({ data });
};

export const obtenerCategoria = async (req, res) => {
  const data = await Categoria.findById(req.params.id);
  res.json({ data });
};

export const crearCategoria = async (req, res) => {
  const data = await Categoria.create(req.body);
  res.json({ data });
};

export const actualizarCategoria = async (req, res) => {
  const data = await Categoria.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json({ data });
};

export const eliminarCategoria = async (req, res) => {
  await Categoria.findByIdAndDelete(req.params.id);
  res.json({ msg: "Categoría eliminada" });
};