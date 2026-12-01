const DownloadApp = () => {
  return (
    <section className="bg-gray-100 py-20">

      <div className="text-center">

        <h2 className="text-5xl font-bold">
          📱 Download Our App
        </h2>

        <p className="mt-4 text-xl">
          Order food anytime, anywhere.
        </p>

        <div className="mt-8 flex justify-center gap-4">

          <button className="bg-black text-white px-8 py-3 rounded-lg">
            Google Play
          </button>

          <button className="bg-black text-white px-8 py-3 rounded-lg">
            App Store
          </button>

        </div>

      </div>

    </section>
  );
};

export default DownloadApp;