const ObjectCard = ({ item }) => {
    return (
        <div className="overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
            <img
                src={item.image}
                alt={item.title}
                className="h-[190px] w-full object-cover"
            />

            <div className="px-4 py-4 text-center">
                <h3 className="text-[20px] font-extrabold uppercase text-blue-600">
                    {item.title}
                </h3>

                <p className="mt-3 text-[14px] font-semibold leading-6 text-black">
                    {item.description}
                </p>
            </div>
        </div>
    );
};

export default ObjectCard;