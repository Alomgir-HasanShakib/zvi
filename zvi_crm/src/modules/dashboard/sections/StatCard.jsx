const StatCard = ({ title, subtitle, value, bgColor }) => {
  return (
    <div className={`${bgColor} rounded-lg p-6 text-white`}>
      <div className="flex">
        <div className="bg-gray-800 rounded-full px-2 mb-2">
          <p className="font-normal">{subtitle}</p>
        </div>
      </div>
      <h3 className="text-xl font-normal mb-2">{title}</h3>
      <p className="text-4xl font-normal">{value}</p>
    </div>
  );
};

export default StatCard;
