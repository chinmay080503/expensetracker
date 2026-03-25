// src/utils/groupData.js
export const groupByDate = (data, type = 'weekly') => {
  const grouped = {};

  data.forEach((item) => {
    const date = new Date(item.date);
    let key = '';

    if (type === 'weekly') {
      const weekStart = new Date(date.setDate(date.getDate() - date.getDay()));
      key = weekStart.toLocaleDateString();
    } else if (type === 'monthly') {
      key = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
    }

    if (!grouped[key]) grouped[key] = 0;
    grouped[key] += Math.abs(item.amount);
  });

  return Object.entries(grouped).map(([name, amount]) => ({ name, amount }));
};
