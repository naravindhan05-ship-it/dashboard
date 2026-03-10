import Card from './Card';

const MetricCard = ({ title, value, icon, trend, trendValue }) => {
  const isPositive = trend === 'up';
  
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {value.toLocaleString()}
          </h3>
          {trendValue && (
            <p className={`text-sm mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '↑' : '↓'} {trendValue}% from last month
            </p>
          )}
        </div>
        <div className={`text-4xl ${icon === 'users' ? 'text-blue-500' : 
                                     icon === 'revenue' ? 'text-green-500' : 
                                     icon === 'orders' ? 'text-purple-500' : 
                                     'text-orange-500'}`}>
          {icon === 'users' && '👥'}
          {icon === 'revenue' && '💰'}
          {icon === 'orders' && '📦'}
          {icon === 'sessions' && '🔥'}
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;
