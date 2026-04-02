import Header from "./components/Header";
import Banner from "./components/Banner";
import ObjectCard from "./components/ObjectCard";
import SubjectCard from "./components/SubjectCard";
import Footer from "./components/Footer";

import objects from "./data/object.json";
import subjects from "./data/subjecs.json";

function App() {
    return (
        <div className="min-h-screen bg-[#f5f5f5]">
            <Header />

            <main className="mx-auto max-w-6xl px-4 py-8">
                <Banner />

                <section className="mt-12">
                    <h2 className="text-center text-[20px] font-extrabold uppercase leading-8 text-black">
                        Should who learn programming in FPT
                        <br />
                        Aptech?
                    </h2>

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {objects.map((item) => (
                            <ObjectCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>

                <section className="mt-14">
                    <h2 className="text-center text-[20px] font-extrabold uppercase text-black">
                        What is the course program?
                    </h2>

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {subjects.map((item) => (
                            <SubjectCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default App;