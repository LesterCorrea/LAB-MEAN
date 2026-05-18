import Producto from "../models/Producto.js";

export const listarProductos = async (req, res) => {
  const data = await Producto.find().populate("categoria");
  res.json({ data });
};

export const obtenerProducto = async (req, res) => {
  const data = await Producto.findById(req.params.id)
                              .populate("categoria");
  res.json({ data });
};

export const crearProducto = async (req, res) => {
  const data = await Producto.create(req.body);
  res.json({ data });
};

export const actualizarProducto = async (req, res) => {
  const data = await Producto.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json({ data });
};

export const eliminarProducto = async (req, res) => {
  await Producto.findByIdAndDelete(req.params.id);
  res.json({ msg: "Producto eliminado" });
};