"use client"
import Header from "./header";


export default function Dashboard_content(){
    const handleOpenTransaction = () => {
        console.log("Abrir modal");
        // setOpenModal(true)
        // ou qualquer outra lógica
      };
    
  
    return(
        <>
        <Header onOpenTransaction={handleOpenTransaction}/>
        <main className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
            

        </main>
         
        </>
    )
}