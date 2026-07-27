import { worlds } from "@/data/worlds";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
  params: Promise<{
    id: string;
  }>;
};


export default async function WorldPage({ params }: Props) {

  const { id } = await params;


  const world = worlds.find(
    (item) => item.id === Number(id)
  );


  if (!world) {
    notFound();
  }


  return (

    <section className="min-h-screen bg-gradient-to-b from-blue-50 to-yellow-50 py-16">

      <div className="max-w-5xl mx-auto px-6">


        <div className="bg-white rounded-3xl shadow-xl p-10 text-center">


          <div className="text-8xl mb-6">
            {world.icon}
          </div>


          <h1 className="text-5xl font-bold text-blue-700">
            {world.name}
          </h1>


          <p className="mt-6 text-xl text-gray-700 leading-9">
            {world.description}
          </p>



          <div className="mt-10 bg-yellow-50 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-yellow-700">
              🚀 مهمتك في هذا العالم
            </h2>


            <p className="mt-4 text-lg">
              أكمل الدروس والتحديات لتجمع XP
              وتفتح مراحل جديدة في رحلة البطل.
            </p>


          </div>



          <Link
            href="/"
            className="inline-block mt-10 bg-blue-600 text-white px-8 py-4 rounded-full text-lg shadow-lg hover:bg-blue-700"
          >
            🗺️ العودة للخريطة
          </Link>


        </div>


      </div>


    </section>

  );
}