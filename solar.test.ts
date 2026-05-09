import { SemsClient, PowerStationDetail } from 'goodwe-sems-client';

describe('GoodWe SEMS Client', () => {
  let client: SemsClient;

  beforeAll(() => {
    const username = process.env.GOODWE_USERNAME;
    const password = process.env.GOODWE_PASSWORD;
    const stationId = process.env.GOODWE_STATION_ID;

    if (!username || !password || !stationId) {
      throw new Error(
        'Missing required environment variables: GOODWE_USERNAME, GOODWE_PASSWORD, GOODWE_STATION_ID'
      );
    }

    client = new SemsClient({
      username,
      password,
      powerStationId: stationId,
    });
  });

  it('should fetch solar values from the power station', async () => {
    const detail: PowerStationDetail = await client.getMonitorDetail();

    expect(detail).toBeDefined();
    expect(detail.info).toBeDefined();
    expect(detail.kpi).toBeDefined();
    expect(detail.inverter).toBeDefined();
    expect(detail.hjgx).toBeDefined();

    expect(detail.info.stationname).toBeDefined();
    expect(typeof detail.info.stationname).toBe('string');

    expect(typeof detail.kpi.pac).toBe('number');
    expect(typeof detail.kpi.power).toBe('number');
    expect(typeof detail.kpi.total_power).toBe('number');
    expect(typeof detail.kpi.month_generation).toBe('number');

    expect(Array.isArray(detail.inverter)).toBe(true);

    expect(typeof detail.hjgx.co2).toBe('number');
    expect(typeof detail.hjgx.tree).toBe('number');
    expect(typeof detail.hjgx.coal).toBe('number');

    console.log('Station Name:', detail.info.stationname);
    console.log('Current Power:', detail.kpi.pac, 'W');
    console.log('Today Generation:', detail.kpi.power, 'kWh');
    console.log('Total Generation:', detail.kpi.total_power, 'kWh');
  });
});
