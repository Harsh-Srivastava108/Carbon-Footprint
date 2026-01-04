
export const mockApi = {
  calculate: (data) => {
    return new Promise((resolve) => {
      console.log('Mock API received:', data);
      const electricity = Number(data.electricity) || 0;
      const transport = Number(data.transport) || 0;
      const electricityCO2 = electricity * 0.233;
      const transportCO2 = transport * 0.21;
      const total = electricityCO2 + transportCO2;

      setTimeout(() => {
        resolve({ data: { score: total.toFixed(2) } });
      }, 500);
    });
  }
};