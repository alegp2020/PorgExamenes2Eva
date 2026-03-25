import java.util.ArrayList;
import java.util.Scanner;

public class MaquinaExpendedora {
    private ArrayList<Productos> lista;
    private double numeroMonedas;
    private double cantidadTotal;

    public MaquinaExpendedora(double numeroMonedas, double cantidadTotal) {
        this.lista = new ArrayList<Productos>();
        this.numeroMonedas = numeroMonedas;
        this.cantidadTotal = cantidadTotal;
    }

    public ArrayList<Productos> getLista() {
        return lista;
    }

    public void setLista(ArrayList<Productos> lista) {
        this.lista = lista;
    }

    public double getNumeroMonedas() {
        return numeroMonedas;
    }

    public void setNumeroMonedas(double numeroMonedas) {
        this.numeroMonedas = numeroMonedas;
    }

    public double getCantidadTotal() {
        return cantidadTotal;
    }

    public void setCantidadTotal(double cantidadTotal) {
        this.cantidadTotal = cantidadTotal;
    }

    public void mostrarProductos() {
        for (Productos p : lista) {
            System.out.println(p);
        }
    }

    public void anadirProducto(Productos p) {
        lista.add(p);
    }

    public void comprobrarDisponibilidad(){
        Scanner sc = new Scanner(System.in);

        mostrarProductos();

        System.out.println("nombre del producto: ");
        String nombreProducto = sc.nextLine();

        for(Productos p : lista){

            if(p.getProducto().equalsIgnoreCase(nombreProducto)){
                if(p.getCantidad() >= 1){
                    p.setCantidad(p.getCantidad()-1);
                    System.out.println("ya se resto la cantidad ahora es: " + p.getCantidad());
                }else{
                    p.setCantidad( p.getCantidad());
                    System.out.println("no disponibilidad");
                }
                return;
            }
        }

        System.out.println("No existe");
    }
}
