"use client"
import Header from "./header";
import WelcomeBanner from "./Welcome_Banner";


export default function Dashboard_content(){
    const handleOpenTransaction = () => {
        console.log("Abrir modal");
        // setOpenModal(true)
        // ou qualquer outra lógica
      };
    
  
    return(
        <>
        <Header onOpenTransaction={handleOpenTransaction}/>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 ">
            <WelcomeBanner/>
            

        </main>
         
        </>
    )
}