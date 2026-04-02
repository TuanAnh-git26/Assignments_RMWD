const SubjectCard = ({ item }) => {
    return (
        <div className="bg-transparent text-center">
            <img
                src={item.image}
                alt={item.subject}
                className="mx-auto h-28 w-28 object-contain"
            />

            <h3 className="mt-4 text-[18px] font-bold text-black">
                {item.subject}
            </h3>

            <p className="mx-auto mt-4 max-w-[320px] text-[14px] leading-6 text-black">
                {item.description}
            </p>
        </div>
    );
};

export default SubjectCard;