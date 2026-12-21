"use client";

import React, { useMemo, useState, useCallback, useEffect } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  MarkerType,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";
import { AlertTriangle, ShieldCheck, FlaskConical, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  DEPENDENCY_MODULES,
  DEPENDENCY_EDGES,
  type DependencyModuleMeta,
} from "@/data/presentationData";
import { StatusBadge } from "@/components/ui/StatusBadge";

type FilterMode = "ALL" | "IMPACTED" | "HIGH_RISK";

type ModuleNodeData = DependencyModuleMeta & Record<string, unknown> & {
  isSelected: boolean;
  isConnected: boolean;
  isDimmed: boolean;
};

type EngineeringFlowNode = Node<ModuleNodeData, "engineering">;

function EngineeringNode({ data }: NodeProps<EngineeringFlowNode>) {
  const borderClass = data.isSelected
    ? "border-gold bg-gold/15"
    : data.status === "MODIFIED"
    ? "border-gold/70 bg-surface-2"
    : data.isConnected
    ? "border-pure/70 bg-surface-2"
    : "border-pure/15 bg-midnight";

  const statusTag =
    data.status === "MODIFIED"
      ? { text: "MODIFIED", cls: "bg-gold text-midnight" }
      : data.status === "TEST"
      ? { text: "TEST", cls: "border border-pure/40 text-pure" }
      : data.riskScore === "HIGH"
      ? { text: "HIGH RISK", cls: "border border-gold/60 text-gold bg-gold/10" }
      : { text: data.status, cls: "border border-pure/20 text-subtle" };

  return (
    <div
      className={`min-w-[196px] border px-3.5 py-2.5 transition-all duration-200 ${borderClass} ${
        data.isDimmed ? "opacity-30" : "opacity-100"
      }`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !rounded-none !border-midnight !bg-gold"
      />
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[9px] tracking-[0.16em] text-subtle uppercase">
          {data.layer}
        </span>
        <span
          className={`px-1.5 py-0.5 font-mono-tech text-[8px] font-semibold tracking-[0.12em] uppercase ${statusTag.cls}`}
        >
          {statusTag.text}
        </span>
      </div>
      <p className="font-mono-tech text-[12px] font-medium text-pure">{data.label}</p>
      <p className="mt-1 truncate font-mono-tech text-[9px] text-dim">{data.path}</p>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !rounded-none !border-midnight !bg-pure/70"
      />
    </div>
  );
}

const nodeTypes = {
  engineering: EngineeringNode,
};

interface DependencyFlowGraphProps {
  externalSelectedId?: string | null;
  compact?: boolean;
  onSelectNode?: (nodeId: string) => void;
}

export function DependencyFlowGraph({
  externalSelectedId = null,
  compact = false,
  onSelectNode,
}: DependencyFlowGraphProps) {
  const [selectedId, setSelectedId] = useState<string>("password_reset");
  const [filterMode, setFilterMode] = useState<FilterMode>("ALL");

  useEffect(() => {
    if (externalSelectedId) {
      setSelectedId(externalSelectedId);
    }
  }, [externalSelectedId]);

  const visibleModuleIds = useMemo(() => {
    if (filterMode === "ALL") return new Set(DEPENDENCY_MODULES.map((m) => m.id));
    if (filterMode === "IMPACTED") {
      return new Set(
        DEPENDENCY_MODULES.filter((m) => m.status === "MODIFIED" || m.status === "IMPACTED").map(
          (m) => m.id
        )
      );
    }
    return new Set(
      DEPENDENCY_MODULES.filter((m) => m.riskScore === "HIGH" || m.layer === "CRITICAL").map(
        (m) => m.id
      )
    );
  }, [filterMode]);

  // Compute direct upstream & downstream neighbors for highlight clarity
  const { upstreamIds, downstreamIds, activeEdgeIds } = useMemo(() => {
    const up = new Set<string>();
    const down = new Set<string>();
    const edgeSet = new Set<string>();

    DEPENDENCY_EDGES.forEach((edge) => {
      if (!visibleModuleIds.has(edge.source) || !visibleModuleIds.has(edge.target)) return;
      if (edge.source === selectedId) {
        down.add(edge.target);
        edgeSet.add(edge.id);
      }
      if (edge.target === selectedId) {
        up.add(edge.source);
        edgeSet.add(edge.id);
      }
    });

    return { upstreamIds: up, downstreamIds: down, activeEdgeIds: edgeSet };
  }, [selectedId, visibleModuleIds]);

  const nodes: EngineeringFlowNode[] = useMemo(() => {
    return DEPENDENCY_MODULES.filter((m) => visibleModuleIds.has(m.id)).map((mod) => {
      const isSelected = mod.id === selectedId;
      const isConnected = upstreamIds.has(mod.id) || downstreamIds.has(mod.id);
      const isDimmed =
        visibleModuleIds.has(selectedId) && !isSelected && !isConnected;

      return {
        id: mod.id,
        type: "engineering",
        position: mod.position,
        data: {
          ...mod,
          isSelected,
          isConnected,
          isDimmed,
        },
        draggable: true,
      };
    });
  }, [visibleModuleIds, selectedId, upstreamIds, downstreamIds]);

  const edges: Edge[] = useMemo(() => {
    return DEPENDENCY_EDGES.filter(
      (e) => visibleModuleIds.has(e.source) && visibleModuleIds.has(e.target)
    ).map((e) => {
      const isHighlighted = activeEdgeIds.has(e.id);
      return {
        id: e.id,
        source: e.source,
        target: e.target,
        label: isHighlighted ? e.label : undefined,
        animated: isHighlighted,
        type: "smoothstep",
        style: {
          stroke: isHighlighted ? "#FFC900" : "#F5F3EF",
          strokeOpacity: isHighlighted ? 0.95 : visibleModuleIds.has(selectedId) ? 0.14 : 0.3,
          strokeWidth: isHighlighted ? 2.2 : 1.1,
        },
        labelStyle: {
          fill: "#FFC900",
          fontSize: 9,
          fontFamily: "var(--font-jetbrains-mono)",
          textTransform: "uppercase",
        },
        labelBgStyle: {
          fill: "#08090B",
          fillOpacity: 1,
          stroke: "rgba(255, 201, 0, 0.38)",
          strokeWidth: 0.75,
        },
        labelBgPadding: [6, 3],
        labelBgBorderRadius: 0,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: isHighlighted ? "#FFC900" : "rgba(245,243,239,0.28)",
          width: 14,
          height: 14,
        },
      };
    });
  }, [visibleModuleIds, activeEdgeIds, selectedId]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: EngineeringFlowNode) => {
      setSelectedId(node.id);
      onSelectNode?.(node.id);
    },
    [onSelectNode]
  );

  const handleInspectorSelect = useCallback(
    (id: string) => {
      setSelectedId(id);
      onSelectNode?.(id);
    },
    [onSelectNode]
  );

  const selectedMod =
    DEPENDENCY_MODULES.find((m) => m.id === selectedId) ?? DEPENDENCY_MODULES[1];

  return (
    <div className="border border-pure/15 bg-surface-1">
      {/* Graph toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pure/10 bg-midnight px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-gold uppercase">
            Dependency Graph Explorer
          </span>
          <span className="hidden text-dim sm:inline">·</span>
          <span className="hidden font-mono-tech text-[10px] text-subtle sm:inline">
            Click any module node to trace callers &amp; dependents
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "ALL", label: "All Modules" },
              { id: "IMPACTED", label: "Modified & Impacted" },
              { id: "HIGH_RISK", label: "High-Risk Paths" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilterMode(item.id)}
              className={`cursor-pointer border px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors ${
                filterMode === item.id
                  ? "border-gold bg-gold font-semibold text-midnight"
                  : "border-pure/15 bg-surface-1 text-muted hover:border-pure/40 hover:text-pure"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main split: React Flow canvas + Node Inspector */}
      <div className={`grid grid-cols-1 ${compact ? "lg:grid-cols-12" : "lg:grid-cols-12"}`}>
        <div
          className={`relative w-full ${
            compact ? "h-[360px] lg:col-span-8" : "h-[460px] lg:col-span-8"
          }`}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodeClick={onNodeClick}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.45}
            maxZoom={1.5}
            proOptions={{ hideAttribution: true }}
            nodesConnectable={false}
          >
            <Background color="rgba(245, 243, 239, 0.08)" gap={24} size={1} />
            <Controls showInteractive={false} position="bottom-left" />
          </ReactFlow>

          {/* Subtle legend overlay */}
          <div className="pointer-events-none absolute right-3 bottom-3 hidden items-center gap-3 border border-pure/12 bg-midnight/90 px-3 py-1.5 font-mono-tech text-[9px] tracking-[0.14em] text-subtle uppercase sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 bg-gold" /> Modified / Active Path
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 border border-pure/50" /> Connected
            </span>
          </div>
        </div>

        {/* Right Node Inspector */}
        <div className="flex flex-col justify-between border-t border-pure/10 bg-midnight p-5 lg:col-span-4 lg:border-t-0 lg:border-l">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-subtle uppercase">
                Module Inspector
              </span>
              <StatusBadge
                variant={selectedMod.riskScore === "HIGH" ? "gold" : selectedMod.riskScore === "MEDIUM" ? "gold-outline" : "pure"}
              >
                {selectedMod.riskScore} Risk
              </StatusBadge>
            </div>

            <h4 className="font-mono-tech text-sm font-semibold text-pure">
              {selectedMod.path}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-muted">{selectedMod.summary}</p>

            {/* Upstream & Downstream quick jump lists */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-pure/10 pt-4">
              <div>
                <p className="mb-1.5 flex items-center gap-1 font-mono-tech text-[9px] tracking-[0.16em] text-subtle uppercase">
                  <ArrowUpRight className="h-3 w-3 text-gold" /> Upstream ({upstreamIds.size})
                </p>
                {upstreamIds.size === 0 ? (
                  <p className="font-mono-tech text-[10px] text-dim">Entry point</p>
                ) : (
                  <div className="flex flex-col gap-1">
                    {Array.from(upstreamIds).map((id) => {
                      const m = DEPENDENCY_MODULES.find((x) => x.id === id);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleInspectorSelect(id)}
                          className="cursor-pointer truncate border border-pure/10 bg-surface-1 px-2 py-1 text-left font-mono-tech text-[10px] text-pure transition-colors hover:border-gold hover:text-gold"
                        >
                          {m?.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <p className="mb-1.5 flex items-center gap-1 font-mono-tech text-[9px] tracking-[0.16em] text-subtle uppercase">
                  <ArrowDownRight className="h-3 w-3 text-gold" /> Downstream ({downstreamIds.size})
                </p>
                {downstreamIds.size === 0 ? (
                  <p className="font-mono-tech text-[10px] text-dim">Terminal leaf</p>
                ) : (
                  <div className="flex flex-col gap-1">
                    {Array.from(downstreamIds).map((id) => {
                      const m = DEPENDENCY_MODULES.find((x) => x.id === id);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleInspectorSelect(id)}
                          className="cursor-pointer truncate border border-pure/10 bg-surface-1 px-2 py-1 text-left font-mono-tech text-[10px] text-pure transition-colors hover:border-gold hover:text-gold"
                        >
                          {m?.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Risk flags */}
            <div className="mt-5 border-t border-pure/10 pt-4">
              <p className="mb-2 flex items-center gap-1.5 font-mono-tech text-[9px] tracking-[0.16em] text-gold uppercase">
                <AlertTriangle className="h-3 w-3" /> Observed Risk Signals (Simulated)
              </p>
              {selectedMod.riskFlags.length === 0 ? (
                <p className="font-mono-tech text-[10px] text-subtle">No active risk warnings.</p>
              ) : (
                <ul className="space-y-1.5">
                  {selectedMod.riskFlags.map((flag) => (
                    <li
                      key={flag}
                      className="border-l border-gold/60 pl-2.5 text-xs text-pure/90"
                    >
                      {flag}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Linked adaptive tests */}
            <div className="mt-5 border-t border-pure/10 pt-4">
              <p className="mb-2 flex items-center gap-1.5 font-mono-tech text-[9px] tracking-[0.16em] text-subtle uppercase">
                <FlaskConical className="h-3 w-3 text-pure" /> Selected Tests Linked
              </p>
              <div className="space-y-1">
                {selectedMod.linkedTests.map((t) => (
                  <p
                    key={t}
                    className="truncate border border-pure/10 bg-surface-1 px-2.5 py-1 font-mono-tech text-[10px] text-muted"
                  >
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-pure/10 pt-3 font-mono-tech text-[10px]">
            <span className="inline-flex items-center gap-1.5 text-subtle">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" />
              Human Gate:
            </span>
            <span className={selectedMod.humanApproval ? "font-semibold text-gold" : "text-pure"}>
              {selectedMod.humanApproval ? "REQUIRED" : "STANDARD"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
