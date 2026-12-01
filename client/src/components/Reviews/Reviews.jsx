const Reviews = () => {
  return (
    <section className="max-w-6xl mx-auto py-20">

      <h2 className="text-4xl font-bold text-center mb-12">
        ⭐ Customer Reviews
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="shadow-lg rounded-xl p-6">
          <h3 className="font-bold text-xl">Rahul</h3>
          <p className="mt-3">
            Amazing food and super fast delivery.
          </p>
        </div>

        <div className="shadow-lg rounded-xl p-6">
          <h3 className="font-bold text-xl">Priya</h3>
          <p className="mt-3">
            Best food delivery experience.
          </p>
        </div>

        <div className="shadow-lg rounded-xl p-6">
          <h3 className="font-bold text-xl">Amit</h3>
          <p className="mt-3">
            Delicious food and affordable price.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Reviews;