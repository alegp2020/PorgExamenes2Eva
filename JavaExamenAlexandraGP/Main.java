import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    public static void main(String[] args) {
        Productos agua = new Productos(2.00,"Agua",2);
        Productos cocacola = new Productos(3.00,"Coca-cola",4);
        Productos cocazero = new Productos(3.00,"coca zero",3);
        Productos naranja = new Productos(5.00,"naranja",1);
        Productos limon = new Productos(4.80,"limon",2);
        Productos nestea = new Productos(2.80,"nestea",4);
        Productos aquarius = new Productos(1.80,"aquarius",2);
        Productos sprite = new Productos(5.80,"sprite",3);

        MaquinaExpendedora maquina = new MaquinaExpendedora(100.00,2.000);

        maquina.anadirProducto(agua);
        maquina.anadirProducto(cocacola);
        maquina.anadirProducto(cocazero);
        maquina.anadirProducto(naranja);
        maquina.anadirProducto(nestea);
        maquina.anadirProducto(sprite);
        maquina.anadirProducto(aquarius);
        maquina.anadirProducto(limon);

        Scanner sc = new Scanner(System.in);

        int opcion;

        do {
            System.out.println("1. Listar productos");
            System.out.println("2. Comprobar productos");
            System.out.println("3. Salir");
            System.out.println("Elige una opcion: ");
            opcion = sc.nextInt();
            sc.nextLine();
            switch (opcion) {
                case 1:
                    maquina.mostrarProductos();
                    break;
                case 2:
                    maquina.comprobrarDisponibilidad();
                    break;
                case 3:
                    break;
                default:
                    System.out.println("Incorrecto elige una de las opciones de las que estan");
            }
        }while(opcion!=3);
        sc.close();
    }
}