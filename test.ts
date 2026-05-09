import { SemsClient } from 'goodwe-sems-client';

const client = new SemsClient({
  username: 'kkgweerasekara@gmail.com',
  password: 'mit12345',
  powerStationId: '33f1e540-2922-405d-aae2-3772ea63a632',
});

async function main() {
  console.log('Testing GoodWe SEMS Client...\n');
  console.log('Fetching power station data...\n');

  const detail = await client.getMonitorDetail();

  console.log('=== Station Info ===');
  console.log(`Name: ${detail.info.stationname}`);
  console.log(`Capacity: ${detail.info.capacity} kW`);
  console.log(`Address: ${detail.info.address}`);
  console.log(`Last Update: ${detail.info.time}`);

  console.log('\n=== Current Generation ===');
  console.log(`Current Power: ${detail.kpi.pac} W`);
  console.log(`Today: ${detail.kpi.power} kWh`);
  console.log(`This Month: ${detail.kpi.month_generation} kWh`);
  console.log(`Total: ${detail.kpi.total_power} kWh`);

  console.log('\n=== Income ===');
  console.log(`Today: ${detail.kpi.day_income} ${detail.kpi.currency}`);
  console.log(`Total: ${detail.kpi.total_income} ${detail.kpi.currency}`);

  console.log('\n=== Inverters ===');
  for (const inv of detail.inverter) {
    console.log(`Model: ${inv.type}`);
    console.log(`Serial: ${inv.sn}`);
    console.log(`Output: ${inv.out_pac} W`);
    console.log(`Temperature: ${inv.tempperature}°C`);
    console.log(`PV1: ${inv.d.vpv1}V / ${inv.d.ipv1}A`);
    console.log(`PV2: ${inv.d.vpv2}V / ${inv.d.ipv2}A`);
    console.log(`Grid: ${inv.d.vac1}V / ${inv.d.iac1}A @ ${inv.d.fac1}Hz`);
  }

  console.log('\n=== Environmental Impact ===');
  console.log(`CO2 Reduced: ${detail.hjgx.co2} tons`);
  console.log(`Equivalent Trees: ${detail.hjgx.tree}`);
  console.log(`Coal Saved: ${detail.hjgx.coal} tons`);

  console.log('\n=== Weather Forecast ===');
  const forecast = detail.weather?.HeWeather6?.[0]?.daily_forecast?.slice(0, 3);
  if (forecast) {
    for (const day of forecast) {
      console.log(`${day.date}: ${day.cond_txt_d}, ${day.tmp_min}-${day.tmp_max}°C`);
    }
  } else {
    console.log('No weather data available');
  }

  console.log('\n✓ Test completed successfully!');
}

main().catch((err) => {
  console.error('Test failed:', err.message);
  process.exit(1);
});
