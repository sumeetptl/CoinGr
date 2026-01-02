import { AdvancedRealTimeChart } from 'react-ts-tradingview-widgets';

interface TradingViewChartProps {
  symbol: string;
  currency: 'INR' | 'USD';
}

export default function TradingViewChart({ symbol, currency }: TradingViewChartProps) {
  const tradingViewSymbol = `${symbol}${currency === 'INR' ? 'INR' : 'USD'}`;

  return (
    <div className="w-full h-96">
      <AdvancedRealTimeChart
        symbol={tradingViewSymbol}
        theme="light"
        height="384px"
        width="100%"
        timezone="Asia/Kolkata"
        locale="en"
        range="1D"
        allow_symbol_change={true}
        studies={["MACD@tv-basicstudies", "RSI@tv-basicstudies"]}
        toolbar_bg="#f1f3f6"
        hide_top_toolbar={false}
        hide_legend={false}
        hide_side_toolbar={false}
        details={true}
        hotlist={true}
        calendar={false}
        show_popup_button={true}
        popup_width="1000"
        popup_height="650"
      />
    </div>
  );
}
