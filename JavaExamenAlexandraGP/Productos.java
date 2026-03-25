public class Productos {
    private double precio;
    private String producto;
    private int cantidad;

    public Productos(double precio, String producto, int cantidad) {
        this.precio = precio;
        this.producto = producto;
        this.cantidad = cantidad;
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }

    public String getProducto() {
        return producto;
    }

    public void setProducto(String producto) {
        this.producto = producto;
    }

    public int getCantidad() {
        return cantidad;
    }

    public void setCantidad(int cantidad) {
        this.cantidad = cantidad;
    }

    @Override
    public String toString() {
        return "Productos{" +
                "precio=" + precio +
                ", producto='" + producto + '\'' +
                ", cantidad=" + cantidad +
                '}';
    }
}

