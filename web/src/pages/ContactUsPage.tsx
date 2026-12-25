import Footer from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";


export default function ContactUsPage() {
  return (
      <>
         <div className="flex min-h-svh flex-col overflow-x-hidden bg-background text-foreground">
           <PageHeader />
   
           <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-12 md:px-12">
             <header className="flex flex-col justify-between gap-6 rounded-3xl border border-primary/15 bg-white/75 p-8 shadow-lg backdrop-blur-md md:flex-row md:items-end">
               <div className="max-w-2xl space-y-3">
                 <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                   Contact Us
                 </p>
                 <h1 className="text-4xl font-bold tracking-tight">
                   Get in Touch
                 </h1>
                 <p className="text-base text-foreground/80">
                   form will go here somewhere
                 </p>
               </div>
              
             </header>
   
           </main>
         </div>
   
         <Footer />
       </>
     );
   }