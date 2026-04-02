import Header from "./components/Header";
import ObjectCard from "./components/ObjectCard";
import SubjectCard from "./components/SubjectCard";
import Footer from "./components/Footer";
import objects from "./data/objects.json";
import subjects from "./data/subjects.json";

function App() {
    return (
        <>
            <Header />

            <main className="px-6 py-10 bg-gray-50">
                <section className="mb-16">
                    <h2 className="text-2xl font-bold text-center mb-8">
                        SHOULD WHO LEARN PROGRAMMING?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {objects.map((item) => (
                            <ObjectCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-center mb-8">
                        WHAT IS THE COURSE PROGRAM?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {subjects.map((item) => (
                            <SubjectCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default App;