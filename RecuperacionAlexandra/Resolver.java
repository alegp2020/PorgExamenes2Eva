import javax.swing.event.InternalFrameAdapter;

public class Resolver {
    private boolean posicionActual;
    private int posicionBala = 0;

    public Resolver(boolean posicionActual, int posicionBala) {
        this.posicionActual = posicionActual;
        this.posicionBala = posicionBala;
    }

    public int getPosicionBala() {
        return posicionBala;
    }

    public void setPosicionBala(int posicionBala) {
        this.posicionBala = posicionBala;
    }

    public boolean isPosicionActual() {
        return posicionActual;
    }

//    public void setPosicionActual(boolean posicionActual) {
//        this.posicionActual = posicionActual;
//    }
//    public  void disparar(){
//        boolean disparar = false;
//        int posAleatoria = 0;
//    for (int i = 0; i < posicionActual; i++) {
//            posAleatoria = (int) (Math.random() * 100);
//            if (posAleatoria == posicionBala) {
//                disparar = true;
//            }
//        }
//    }

    public void posicionActual() {
        if(posicionBala[0])
    }
    public void siguienteBala(){
    if(posicionBala == 0){
        System.out.println("No se puede siguiente bala");
        }else{
            for (int i = 0; i < posicionBala; i++){
                System.out.println(posicionBala[i]);
            }
        }
    }

}
