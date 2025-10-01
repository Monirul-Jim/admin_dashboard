'use client'
import React from 'react';

export interface PriceCardData {
  title: string;
  symbol: string;
  balance: number;
  currency:string;
  fiatValue: number;
  volume: number;
  change: number; // e.g., "+1.43%"
  isUp: boolean;
}

// src/types/chart.ts

export interface CandlestickDataPoint {
  date: string; // X-axis label, e.g., '2017-01' or 'Jul 18'
  open: number;
  high: number;
  low: number;
  close: number;
}
export interface MarketPair {
  coin: string;
  price: number;
  volume: number;
  change: number; // Percentage
}

export interface OrderBookEntry {
  price: number;
  size: number;
  sum: number;
}


export const cardData: PriceCardData[] = [
  { title: 'Total balance', currency: 'LTC', balance: 2.30, fiatValue: 52252.20, volume: 102.691, change: 0.83, isUp: true },
  { title: 'USDBTC', currency: '$', balance: 3307.05, fiatValue: 22817.47, volume: 102.691, change: 0, isUp: true },
  { title: 'LTC/BTC', currency: 'B', balance: 0.00256, fiatValue: 59.02, volume: 31.268, change: 0, isUp: false },
  { title: 'ETH/BTC', currency: 'E', balance: 0.07334, fiatValue: 1691.75, volume: 32.882, change: 0, isUp: true },
  { title: 'XMR/BTC', currency: 'X', balance: 0.008884, fiatValue: 167.66, volume: 28.957, change: 0, isUp: false },
];

export const marketData: MarketPair[] = [
  { coin: 'ETH', price: 0.032395756, volume: 427.563, change: 1.91 },
  { coin: 'XRP', price: 0.00002205, volume: 102.691, change: 4.71 },
  { coin: 'LTC', price: 0.0087779, volume: 32.982, change: -0.84 },
  { coin: 'LTC', price: 0.00456585, volume: 21.268, change: 1.28 },
  { coin: 'XMR', price: 0.00709579, volume: 28.957, change: -1.88 },
  { coin: 'BCC', price: 0.0226473, volume: 29.950, change: 0.10 },
  { coin: 'ABC', price: 0.00133103, volume: 21.597, change: -3.20 },
  { coin: 'TRX', price: 0.00009595, volume: 14.195, change: -0.93 },
  { coin: 'SC', price: 0.00000026, volume: 9.537, change: 10.04 },
  { coin: 'OMG', price: 0.00074483, volume: 8.820, change: 0.67 },
  { coin: 'CHR', price: 0.0000723, volume: 7.423, change: -4.21 },
  { coin: 'AVA', price: 0.0000967, volume: 6.863, change: 1.50 },
  { coin: 'DASH', price: 0.0025500, volume: 6.693, change: -1.51 },
  { coin: 'LINK', price: 0.0043813, volume: 6.290, change: 2.44 },
  { coin: 'EOS', price: 0.00050505, volume: 6.144, change: -1.62 },
];

export const orderBookData: { sell: OrderBookEntry[], buy: OrderBookEntry[] } = {
  sell: [
    { price: 0.00392601, size: 1.2464874, sum: 1.2635359 },
    { price: 0.00392574, size: 0.1707225, sum: 1.4342584 },
    { price: 0.003998989, size: 0.00001222, sum: 1.4370006 },
    { price: 0.003998963, size: 0.0536476, sum: 1.5103902 },
    { price: 0.003998933, size: 0.3068527, sum: 1.8170709 },
    { price: 0.003997933, size: 0.01216268, sum: 1.8321037 },
    { price: 0.003995950, size: 0.0003956, sum: 1.83243963 },
    { price: 0.003998784, size: 0.000803, sum: 1.83324257 },
    { price: 0.003998998, size: 0.10195578, sum: 2.01529835 },
    { price: 0.003998999, size: 0.7686997, sum: 2.02544832 },
  ].reverse(), // Reverse so highest price is at the top
  buy: [
    { price: 0.003892300, size: 0.0863200, sum: 0.0873626 },
    { price: 0.003892200, size: 0.00873626, sum: 0.0882357 },
    { price: 0.003891700, size: 2.99999999, sum: 3.0882357 },
    { price: 0.003891322, size: 2.99999999, sum: 4.7907973 },
    { price: 0.00399053, size: 0.0002205, sum: 4.795578 },
    { price: 0.00389056, size: 0.0378439, sum: 5.4022787 },
    { price: 0.00388917, size: 0.482679, sum: 5.9678866 },
    { price: 0.00388950, size: 0.0371729, sum: 5.9688666 },
    { price: 0.00388825, size: 0.0078378, sum: 5.9698438 },
    { price: 0.003887474, size: 0.2949037, sum: 6.2437620 },
  ],
};

// Simplified Candlestick data for Recharts component
export const mockCandleData: CandlestickDataPoint[] = [
    { date: '2025-09-25', open: 100, high: 110, low: 95, close: 105 },
    { date: '2025-09-26', open: 105, high: 108, low: 100, close: 102 },
    { date: '2025-09-27', open: 102, high: 107, low: 101, close: 106 },
    { date: '2025-09-28', open: 106, high: 109, low: 104, close: 105 },
    { date: '2025-09-29', open: 105, high: 112, low: 104, close: 111 },
  ];
import { ArrowDown, ArrowUp } from 'lucide-react';
import { ResponsiveContainer, ComposedChart, XAxis, YAxis, CartesianGrid, Bar, Line, Tooltip } from 'recharts';

export default function CryptoDashboard() {
  // ===== HeaderCard Component =====
  const HeaderCard = ({ title, currency, balance, fiatValue, volume, change, isUp }: PriceCardData) => {
    const changeColor = isUp ? 'text-buy-green' : 'text-sell-red';
    const Icon = isUp ? ArrowUp : ArrowDown;

    const balanceStr = title === 'Total balance' ? balance.toFixed(2) : balance.toFixed(5);
    const fiatStr = fiatValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const volumeStr = Number(volume).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

    return (
      <div className="bg-card-bg p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          <div className="w-6 h-6 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue font-bold text-xs">{currency}</div>
        </div>

        <div className="text-xl font-semibold text-gray-800">
          {balanceStr} <span className="text-sm text-gray-500">{currency}</span>
        </div>

        <div className="text-sm text-gray-500 mt-1">
          ${fiatStr} <span className="text-xs text-gray-400">| Volume: {volumeStr}</span>
        </div>

        {title === 'Total balance' && (
          <div className="mt-2 text-xs flex items-center">
            <Icon className={`h-4 w-4 mr-1 ${changeColor}`} />
            <span className={`font-semibold ${changeColor}`}>+{change}%</span>
            <span className="ml-2 text-gray-500">Since last week</span>
          </div>
        )}
      </div>
    );
  };

  // ===== MarketTable Component =====
  const MarketTable = ({ data }: { data: MarketPair[] }) => (
    <div className="bg-card-bg p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full min-h-[500px]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Markets</h3>
        <div className="text-xs text-gray-500 flex space-x-2">
          <span>All</span>
          <span className='font-bold text-gray-800'>BTC</span>
          <span>ETH</span>
        </div>
      </div>

      <table className="w-full text-xs">
        <thead>
          <tr className="text-gray-500 uppercase text-left border-b border-gray-200">
            <th className="py-2 w-1/4">Coin</th>
            <th className="py-2 w-1/4 text-right">Price</th>
            <th className="py-2 w-1/4 text-right">Volume</th>
            <th className="py-2 w-1/4 text-right">Change</th>
          </tr>
        </thead>
        <tbody>
          {data.map((pair, index) => (
            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
              <td className="py-2 font-medium text-gray-700">{pair.coin}</td>
              <td className="py-2 text-right">{pair.price.toFixed(8)}</td>
              <td className="py-2 text-right">{pair.volume.toFixed(3)}</td>
              <td className={`py-2 text-right font-semibold ${pair.change >= 0 ? 'text-buy-green' : 'text-sell-red'}`}>
                {pair.change > 0 ? '+' : ''}{pair.change.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

//   // ===== CandlestickChart Component =====
//   const CandlestickChart = () => {
//     const data = mockCandleData;
//     const minY = Math.min(...data.map(d => d.low)) * 0.95;
//     const maxY = Math.max(...data.map(d => d.high)) * 1.05;

//     return (
//       <div className="w-full h-full bg-white rounded-lg p-4 flex flex-col">
//         <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
//           <h2 className="text-lg font-semibold text-gray-800">LTC/BTC</h2>
//           <div className="flex space-x-2 text-sm text-gray-600">
//             {['1m', '5m', '1h', '1D', '1W', '1Y'].map(t => (
//               <span key={t} className={`py-1 px-2 rounded cursor-pointer ${t === '1m' ? 'bg-primary-blue text-white' : 'hover:bg-gray-100'}`}>{t}</span>
//             ))}
//           </div>
//         </div>

//         <ResponsiveContainer width="100%" height="90%">
//           <ComposedChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
//             <CartesianGrid stroke="#e0e0e0" vertical={false} strokeDasharray="3 3" />
//             <XAxis dataKey="date" tickLine={false} axisLine={{ stroke: '#e0e0e0' }} tick={{ fill: '#888', fontSize: 10 }} interval="preserveStartEnd" padding={{ left: 20, right: 20 }} />
//             <YAxis orientation="right" stroke="#e0e0e0" tickLine={false} axisLine={false} tick={{ fill: '#888', fontSize: 10 }} domain={[minY, maxY]} width={40} />
//             <Bar dataKey="close" barSize={10} shape={({ x, y, width, payload }) => (
//               <rect x={x} y={y} width={width} height={10} fill={payload.close > payload.open ? '#48bb78' : '#f56565'} />
//             )} />
//           </ComposedChart>
//         </ResponsiveContainer>
//       </div>
//     );
//   };

const CandlestickChart = () => {
  const data = mockCandleData;
  const minY = Math.min(...data.map(d => d.low)) * 0.95;
  const maxY = Math.max(...data.map(d => d.high)) * 1.05;

  // Map data for chart (calculate y positions)
  const chartData = data.map(d => ({
    ...d,
    openY: maxY - d.open,
    closeY: maxY - d.close,
    highY: maxY - d.high,
    lowY: maxY - d.low,
  }));

  // Custom big blocky candlestick
  const Candlestick = ({ x, payload }: any) => {
    const isUp = payload.close >= payload.open;
    const color = isUp ? '#22c55e' : '#ef4444'; // green or red
    const candleWidth = 25; // big width for blocky candle
    const barHeight = Math.max(2, Math.abs(payload.closeY - payload.openY));
    const yPos = Math.min(payload.openY, payload.closeY);

    return (
      <g>
        {/* Wick line */}
        <line
          x1={x}
          x2={x}
          y1={payload.highY}
          y2={payload.lowY}
          stroke={color}
          strokeWidth={3} // thicker wick
        />
        {/* Big block candle */}
        <rect
          x={x - candleWidth / 2}
          y={yPos}
          width={candleWidth}
          height={barHeight === 0 ? 2 : barHeight} // minimum 2px so visible
          fill={color}
          rx={2} // slightly rounded corners
        />
      </g>
    );
  };

  return (
    <div className="w-full h-full bg-white rounded-lg p-4 flex flex-col shadow-md border border-gray-200">
      <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
        <h2 className="text-lg font-semibold text-gray-800">LTC/BTC</h2>
        <div className="flex space-x-2 text-sm text-gray-600">
          {['1m', '5m', '1h', '1D', '1W', '1Y'].map(t => (
            <span
              key={t}
              className={`py-1 px-2 rounded cursor-pointer ${
                t === '1D' ? 'bg-primary-blue text-white' : 'hover:bg-gray-100'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height="90%">
        <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
          <CartesianGrid stroke="#e0e0e0" vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={{ stroke: '#e0e0e0' }}
            tick={{ fill: '#555', fontSize: 12 }}
            interval={0}
            padding={{ left: 20, right: 20 }}
          />
          <YAxis
            orientation="right"
            stroke="#e0e0e0"
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#555', fontSize: 12 }}
            domain={[minY, maxY]}
            width={60}
          />
          <Tooltip
            formatter={(value: number, name: string) => [value, name]}
            labelStyle={{ color: '#555' }}
            contentStyle={{ backgroundColor: '#f9f9f9', border: '1px solid #ddd' }}
          />
          <Bar dataKey="close" barSize={35} shape={Candlestick} /> {/* bigger bars */}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};


  // ===== OrderBook Component =====
  const OrderBook = ({ title, type, data }: { title: string; type: 'buy' | 'sell'; data: OrderBookEntry[] }) => {
    const isSell = type === 'sell';
    const textColor = isSell ? 'text-sell-red' : 'text-buy-green';
    const maxSize = Math.max(...data.map(item => item.size));

    return (
       <div className="bg-card-bg p-4 rounded-lg shadow-sm border border-gray-100 h-full">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        <span className="text-xs text-primary-blue hover:underline cursor-pointer">View all</span>
      </div>

      <table className="w-full text-xs font-mono">
        <thead>
          <tr className="text-gray-500 uppercase text-left border-b border-gray-200">
            <th className="py-1">Price</th>
            <th className="py-1 text-right">{isSell ? 'SumLTC' : 'Size'}</th>
            <th className="py-1 text-right">Sum(BTC)</th>
          </tr>
        </thead>

        <tbody>
          {data.map((entry, index) => {
            const widthPercentage = (entry.size / maxSize) * 100;

            return (
              <tr key={index} className="relative h-6 hover:bg-gray-50 cursor-pointer">
                {/* Price cell with background bar */}
                <td className="relative">
                  <div
                    className={`absolute inset-0 z-0 transition-all duration-300 ${isSell ? 'bg-sell-red/10' : 'bg-buy-green/10'}`}
                    style={{ width: `${widthPercentage}%`, left: isSell ? `${100 - widthPercentage}%` : '0' }}
                  />
                  <span className={`relative z-10 py-0.5 block ${textColor}`}>{entry.price.toFixed(6)}</span>
                </td>

                {/* Size / SumLTC */}
                <td className="relative z-10 py-0.5 text-right text-gray-800">{entry.size.toFixed(7)}</td>

                {/* Sum(BTC) */}
                <td className="relative z-10 py-0.5 text-right text-gray-500">{entry.sum.toFixed(7)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    );
  };

  // ===== TradingPanel Component =====
  const TradingPanel = () => {
    const [activeTab, setActiveTab] = React.useState<'Buy' | 'Sell'>('Buy');
    const tabs = ['Buy', 'Sell'];

    return (
      <div className="bg-card-bg p-4 rounded-lg shadow-sm border border-gray-100">
        <div className="flex justify-between mb-4 border-b border-gray-200 pb-2">
          <h3 className="text-lg font-semibold text-gray-800">Operations</h3>
          <div className="flex space-x-1">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as 'Buy' | 'Sell')}
                className={`px-3 py-1 text-sm font-semibold rounded ${activeTab === tab ? (tab === 'Buy' ? 'bg-buy-green text-white' : 'bg-sell-red text-white') : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <h4 className="text-sm font-medium mb-3">Place new order</h4>

        <form className="space-y-3">
          <div className="relative">
            <input type="number" placeholder="0.00" defaultValue="2.30" className="w-full p-3 pr-12 border border-gray-300 rounded-lg text-gray-800 focus:ring-primary-blue focus:border-primary-blue text-sm" />
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 text-sm">LTC</span>
          </div>

          <div className="relative">
            <input type="number" placeholder="0.000000" defaultValue="227.03" className="w-full p-3 pr-12 border border-gray-300 rounded-lg text-gray-800 focus:ring-primary-blue focus:border-primary-blue text-sm" />
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 text-sm">USD</span>
          </div>

          <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
            <span className="text-sm text-gray-600">Total</span>
            <span className="text-sm font-semibold text-gray-800">5,769.27 $</span>
          </div>

          <button type="submit" className={`w-full py-3 mt-4 rounded-lg text-white font-bold transition-colors ${activeTab === 'Buy' ? 'bg-primary-blue hover:bg-blue-600' : 'bg-sell-red hover:bg-red-600'}`}>
            Proceed to wallet
          </button>
        </form>

        <p className="mt-4 text-xs text-gray-500 italic">The final amount could change depending on current market conditions.</p>
      </div>
    );
  };

  // ===== Dashboard Layout =====
  return (
    <div className="p-4 md:p-8 transition-all duration-300 lg:ml-64 pt-20 lg:pt-24  lg:p-6">
      {/* Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {cardData.map((card, index) => (
          <HeaderCard key={index} {...card} />
        ))}
      </div>

      {/* Market & Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-1"><MarketTable data={marketData} /></div>
        <div className="xl:col-span-2 h-[400px]"><CandlestickChart /></div>
      </div>

      {/* Order Books & Trading */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <OrderBook title="Sell Orders" type="sell" data={orderBookData.sell} />
        <OrderBook title="Buy Orders" type="buy" data={orderBookData.buy} />
        <TradingPanel />
      </div>
    </div>
  );
}
