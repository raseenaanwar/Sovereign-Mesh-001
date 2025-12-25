
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Transaction } from '../types';

interface FlowVisualizationProps {
  transactions: Transaction[];
  activeIntent?: { amount: number; recipient: string } | null;
}

const FlowVisualization: React.FC<FlowVisualizationProps> = ({ transactions, activeIntent }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const simulationRef = useRef<d3.Simulation<any, any>>(null);
  const [nodes, setNodes] = useState<any[]>([]);
  const [links, setLinks] = useState<any[]>([]);

  // Initialize nodes
  useEffect(() => {
    const initialNodes = [
      { id: "Agent 001", type: "CENTER", activity: 0, lastValue: 0 },
      { id: "GPU-Cluster-Alpha", type: "PROVIDER", activity: 0, lastValue: 0 },
      { id: "Storage-Node-7", type: "PROVIDER", group: 2, activity: 0, lastValue: 0 },
      { id: "Analysis-Unit-B", type: "PROVIDER", group: 2, activity: 0, lastValue: 0 },
    ];
    setNodes(initialNodes);
    
    setLinks([
      { source: "Agent 001", target: "GPU-Cluster-Alpha", value: 1, status: 'IDLE' },
      { source: "Agent 001", target: "Storage-Node-7", value: 1, status: 'IDLE' },
      { source: "Agent 001", target: "Analysis-Unit-B", value: 1, status: 'IDLE' },
    ]);
  }, []);

  // Update simulation when data changes
  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) return;

    const width = 400;
    const height = 400;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Re-calculate link statuses based on activeIntent and transactions
    const currentLinks = links.map(l => {
      let status = 'IDLE';
      let value = 1;
      
      // If there's an active intent to a provider (simulation: we map to GPU cluster usually)
      if (activeIntent && l.target === "GPU-Cluster-Alpha") {
        status = 'PENDING';
        value = activeIntent.amount;
      }
      
      // Check last transaction to see if it targets this node
      const lastTx = transactions[0];
      if (lastTx && l.target === "GPU-Cluster-Alpha") {
        status = 'SETTLED';
        value = lastTx.amount;
      }

      return { ...l, status, value };
    });

    const simulation = d3.forceSimulation<any>(nodes)
      .force("link", d3.forceLink<any, any>(currentLinks).id(d => d.id).distance(130))
      .force("charge", d3.forceManyBody().strength(-1000))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(40));

    simulationRef.current = simulation;

    // Defs for filters
    const defs = svg.append("defs");
    
    // Emerald Glow
    const glow = defs.append("filter").attr("id", "glow-emerald");
    glow.append("feGaussianBlur").attr("stdDeviation", "4").attr("result", "coloredBlur");
    const mergeEmerald = glow.append("feMerge");
    mergeEmerald.append("feMergeNode").attr("in", "coloredBlur");
    mergeEmerald.append("feMergeNode").attr("in", "SourceGraphic");

    // Blue Glow for Pending
    const blueGlow = defs.append("filter").attr("id", "glow-blue");
    blueGlow.append("feGaussianBlur").attr("stdDeviation", "2").attr("result", "coloredBlur");
    const mergeBlue = blueGlow.append("feMerge");
    mergeBlue.append("feMergeNode").attr("in", "coloredBlur");
    mergeBlue.append("feMergeNode").attr("in", "SourceGraphic");

    const link = svg.append("g")
      .selectAll("line")
      .data(currentLinks)
      .join("line")
      .attr("stroke", d => d.status === 'PENDING' ? '#3b82f6' : d.status === 'SETTLED' ? '#10b981' : '#1e293b')
      .attr("stroke-width", d => d.status === 'IDLE' ? 1 : 3)
      .attr("stroke-opacity", d => d.status === 'IDLE' ? 0.2 : 1)
      .attr("stroke-dasharray", d => d.status === 'PENDING' ? "5,5" : "0")
      .attr("filter", d => d.status === 'SETTLED' ? "url(#glow-emerald)" : d.status === 'PENDING' ? "url(#glow-blue)" : "none")
      .attr("class", d => d.status === 'PENDING' ? "animate-pulse-fast" : "");

    const nodeGroup = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(d3.drag<any, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

    nodeGroup.append("circle")
      .attr("r", d => {
        let base = d.type === "CENTER" ? 18 : 12;
        // Scale up receiver if active settlement
        if (d.id === "GPU-Cluster-Alpha" && (activeIntent || transactions.length > 1)) {
           return base * 1.4;
        }
        return base;
      })
      .attr("fill", d => d.type === "CENTER" ? "#10b981" : "#020617")
      .attr("stroke", d => {
        if (d.type === "CENTER") return "#10b981";
        if (d.id === "GPU-Cluster-Alpha" && activeIntent) return "#3b82f6";
        if (d.id === "GPU-Cluster-Alpha" && transactions.length > 0) return "#10b981";
        return "#1e293b";
      })
      .attr("stroke-width", 2)
      .attr("filter", d => d.type === "CENTER" ? "url(#glow-emerald)" : "none")
      .attr("class", d => d.id === "GPU-Cluster-Alpha" && activeIntent ? "animate-pulse" : "");

    nodeGroup.append("text")
      .text(d => d.id)
      .attr("dy", d => d.type === "CENTER" ? 38 : 28)
      .attr("text-anchor", "middle")
      .attr("fill", d => d.type === "CENTER" ? "#10b981" : "#64748b")
      .attr("font-size", "9px")
      .attr("font-weight", "900")
      .attr("text-transform", "uppercase")
      .attr("letter-spacing", "0.1em");

    simulation.on("tick", () => {
      link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

      nodeGroup.attr("transform", d => {
        // Force center Agent 001
        if (d.type === "CENTER") {
          d.x = width / 2;
          d.y = height / 2;
        }
        return `translate(${d.x},${d.y})`;
      });
    });

    // Re-heat simulation on any data change
    simulation.alpha(1).restart();

    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: any) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => simulation.stop();
  }, [transactions, activeIntent, nodes.length]);

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500">Live ASM Topology</h3>
          <p className="text-[9px] font-bold text-slate-500 uppercase">Value Flow Mapping</p>
        </div>
        <div className={`w-2 h-2 rounded-full ${activeIntent ? 'bg-blue-500 animate-ping' : 'bg-emerald-500'} shadow-[0_0_10px_rgba(16,185,129,0.5)]`}></div>
      </div>
      
      <div className="relative flex justify-center items-center h-[300px]">
        <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 400 400" className="overflow-visible" />
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-500">
          <span>Active Intent</span>
          <span className={activeIntent ? 'text-blue-400' : 'text-slate-700'}>
            {activeIntent ? `${activeIntent.amount} MNEE` : 'STANDBY'}
          </span>
        </div>
        <div className="h-1 bg-slate-950 rounded-full overflow-hidden">
          <div className={`h-full bg-emerald-500 transition-all duration-1000 ${activeIntent ? 'w-1/2 animate-pulse' : 'w-full'}`}></div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-fast {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -20; }
        }
        .animate-pulse-fast {
          animation: pulse-fast 0.5s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default FlowVisualization;
