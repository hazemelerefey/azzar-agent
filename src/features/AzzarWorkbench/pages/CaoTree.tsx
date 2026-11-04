import { Flexbox, Icon, Tag } from '@azzar/ui';
import {
  Bot,
  Building2,
  ChevronDown,
  ChevronRight,
  Cpu,
  Crown,
  Folder,
  Lock,
  Network,
  RefreshCw,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { type FC, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router';

import { useIsDark } from '@/hooks/useIsDark';
import { missionService } from '@/services/mission';

import { AVATAR_ORCHESTRATOR_KEY, avatarUrl, getDepartmentTemplate } from '../catalog';
import {
  buildCaoTree,
  type CaoNode,
  type CaoNodeType,
  type CaoRisk,
  countNodes,
} from '../domain/cao';
import { useChatWithAgent } from '../hooks/useChatWithAgent';
import { useWorkbench } from '../hooks/useWorkbench';
import { type AzzarKey, useAzzarT } from '../ui/i18n';
import { AgentAvatar, Btn, Card, DeptAvatar, formatUsd, Header, Page, styles } from '../ui/kit';

const RISK_KEY: Record<CaoRisk, AzzarKey> = {
  blocked: 'riskBlocked',
  needs_decision: 'riskNeeds',
  none: 'riskNone',
  running: 'riskRunning',
};

const RISK_COLOR: Record<CaoRisk, 'default' | 'blue' | 'gold' | 'red' | 'green'> = {
  blocked: 'red',
  needs_decision: 'gold',
  none: 'green',
  running: 'blue',
};

const NODE_ICON: Record<CaoNodeType, any> = {
  agent: Bot,
  approval_gate: ShieldCheck,
  cao: Network,
  dag_node: Cpu,
  department: Building2,
  group: Folder,
  mission: Target,
  project: Folder,
  root: Crown,
};

const TreeBranchNode: FC<{
  collapsed: Set<string>;
  depth: number;
  isLast: boolean;
  node: CaoNode;
  onChat?: (targetId: string) => void;
  toggle: (id: string) => void;
}> = ({ collapsed, depth, isLast, node, onChat, toggle }) => {
  const { bi, t } = useAzzarT();
  const dark = useIsDark();
  const closed = collapsed.has(node.id);
  const hasChildren = node.children.length > 0;
  const missionId = node.type === 'mission' ? node.id.replace(/^mission:/, '') : null;
  const NodeIcon = NODE_ICON[node.type] || Network;
  const agentId = node.type === 'agent' ? node.id.split(':')[2] : null;
  const deptId = node.type === 'department' ? node.id.replace(/^dept:/, '') : null;
  const dept = deptId ? getDepartmentTemplate(deptId) : null;

  return (
    <div
      style={{
        marginInlineStart: depth === 0 ? 0 : 28,
        paddingBlockStart: depth === 0 ? 0 : 10,
        position: 'relative',
      }}
    >
      {/* Visual tree connector lines */}
      {depth > 0 && (
        <>
          <div
            style={{
              background: 'var(--ant-color-border-secondary, #2b303b)',
              height: isLast ? 26 : '100%',
              insetInlineStart: -16,
              position: 'absolute',
              top: 0,
              width: 2,
            }}
          />
          <div
            style={{
              background: 'var(--ant-color-border-secondary, #2b303b)',
              height: 2,
              insetInlineStart: -16,
              position: 'absolute',
              top: 26,
              width: 16,
            }}
          />
        </>
      )}

      {/* Node Card in @azzar/ui design system */}
      <div
        style={{
          alignItems: 'center',
          background:
            node.type === 'cao' || node.type === 'root'
              ? 'var(--ant-color-fill-Tertiary, var(--ant-color-bg-container))'
              : 'var(--ant-color-bg-container)',
          border:
            node.risk === 'needs_decision'
              ? '1px solid var(--ant-color-warning)'
              : node.risk === 'blocked'
                ? '1px solid var(--ant-color-error)'
                : '1px solid var(--ant-color-border-secondary, #23262d)',
          borderRadius: 10,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          justifyContent: 'space-between',
          padding: '10px 14px',
        }}
      >
        <Flexbox horizontal align="center" gap={10} wrap="wrap">
          {hasChildren ? (
            <button
              aria-label={closed ? 'Expand' : 'Collapse'}
              type="button"
              style={{
                alignItems: 'center',
                background: 'var(--ant-color-fill-secondary)',
                border: 'none',
                borderRadius: 6,
                color: 'var(--ant-color-text)',
                cursor: 'pointer',
                display: 'inline-flex',
                height: 24,
                justifyContent: 'center',
                width: 24,
              }}
              onClick={() => toggle(node.id)}
            >
              <Icon icon={closed ? ChevronRight : ChevronDown} size={14} />
            </button>
          ) : (
            <span style={{ display: 'inline-block', width: 24 }} />
          )}

          {node.type === 'agent' && agentId ? (
            <AgentAvatar agent={agentId} size={30} />
          ) : node.type === 'department' && dept ? (
            <DeptAvatar department={dept} size={30} />
          ) : node.type === 'cao' ? (
            <img
              alt="Azzar Agent"
              height={30}
              src={avatarUrl(AVATAR_ORCHESTRATOR_KEY, dark)}
              style={{ borderRadius: 8, flex: 'none', objectFit: 'contain' }}
              width={30}
            />
          ) : (
            <div
              style={{
                alignItems: 'center',
                background: 'var(--ant-color-fill-secondary)',
                borderRadius: 8,
                color: 'var(--ant-color-primary)',
                display: 'inline-flex',
                height: 30,
                justifyContent: 'center',
                width: 30,
              }}
            >
              <Icon icon={NodeIcon} size={16} />
            </div>
          )}

          <Flexbox gap={2}>
            {missionId ? (
              <Link
                to={`/azzar/missions/${missionId}`}
                style={{
                  color: 'var(--ant-color-primary)',
                  fontSize: 13,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {bi(node.label)}
              </Link>
            ) : (
              <strong style={{ fontSize: 13 }}>{bi(node.label)}</strong>
            )}
            {node.meta && (
              <span style={{ ...styles.muted, fontSize: 11 }}>
                <code>{node.meta}</code>
              </span>
            )}
          </Flexbox>
        </Flexbox>

        <Flexbox horizontal align="center" gap={8} wrap="wrap">
          {node.type === 'cao' && onChat && (
            <Btn primary onClick={() => onChat('cao')}>
              <Icon icon={Bot} size="small" />
              <span>{t('chatWithCao')}</span>
            </Btn>
          )}
          {node.type === 'agent' && agentId && onChat && (
            <Btn onClick={() => onChat(agentId)}>
              <Icon icon={Bot} size="small" />
              <span>{t('chat')}</span>
            </Btn>
          )}
          <Tag size="small">{node.type === 'cao' ? 'coordinator' : node.type}</Tag>
          <Tag color={RISK_COLOR[node.risk]} size="small">
            {t(RISK_KEY[node.risk])}
          </Tag>
          {node.tokens > 0 && (
            <Tag color="blue" size="small">
              {node.tokens.toLocaleString()} tokens
            </Tag>
          )}
          <Tag size="small">{formatUsd(node.costUsd)}</Tag>
        </Flexbox>
      </div>

      {/* Child Branch Nodes */}
      {!closed && hasChildren && (
        <div style={{ position: 'relative' }}>
          {node.children.map((c, idx) => (
            <TreeBranchNode
              collapsed={collapsed}
              depth={depth + 1}
              isLast={idx === node.children.length - 1}
              key={c.id}
              node={c}
              toggle={toggle}
              onChat={onChat}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const collectIds = (n: CaoNode): string[] => [n.id, ...n.children.flatMap(collectIds)];

const CaoTree: FC = () => {
  const { t } = useAzzarT();
  const data = useWorkbench((s) => s);
  const isAdminStore = useWorkbench((s) => Boolean(s.isAdmin));
  const setAdminMode = useWorkbench((s) => s.setAdminMode);
  const syncMissions = useWorkbench((s) => s.syncMissions);
  const { chatWithAgent, loadingAgent } = useChatWithAgent();
  const [loading, setLoading] = useState(false);
  const [serverTree, setServerTree] = useState<CaoNode | null>(null);
  const [serverForbiddenReason, setServerForbiddenReason] = useState<string | null>(null);

  const loadLiveState = useCallback(async () => {
    if (process.env.NODE_ENV === 'test') return;
    setLoading(true);
    try {
      const res = await missionService.getCaoTree('company');
      setServerTree(res.tree as CaoNode);
      setServerForbiddenReason(null);
      setAdminMode(true);
      syncMissions(res.missions as any);
    } catch (err: any) {
      setServerTree(null);
      setServerForbiddenReason(err?.message || null);
    } finally {
      setLoading(false);
    }
  }, [setAdminMode, syncMissions]);

  useEffect(() => {
    void loadLiveState();
  }, [loadLiveState]);

  const tree = serverTree ?? buildCaoTree(data, 'company');
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const toggle = (id: string) =>
    setCollapsed((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <Page>
      <Header
        subtitle={`${t('caoSubtitle')} (${countNodes(tree)} nodes · ${tree.tokens.toLocaleString()} tokens · ${formatUsd(tree.costUsd)})`}
        title={t('caoTitle')}
        actions={
          <Flexbox horizontal align="center" gap={8} wrap="wrap">
            <Btn primary disabled={Boolean(loadingAgent)} onClick={() => void chatWithAgent('cao')}>
              <Icon icon={Bot} size="small" />
              <span>{loadingAgent === 'cao' ? '...' : t('chatWithCao')}</span>
            </Btn>
            {serverTree ? (
              <Tag color="blue" size="small">
                Admin Inspector · PostgreSQL Live
              </Tag>
            ) : (
              <Tag color="default" size="small">
                System Tree · Active
              </Tag>
            )}
            <Btn disabled={loading} onClick={() => void loadLiveState()}>
              <Icon icon={RefreshCw} size="small" />
              <span>{loading ? '...' : 'Sync DB'}</span>
            </Btn>
            <Btn onClick={() => setCollapsed(new Set())}>{t('expandAll')}</Btn>
            <Btn
              onClick={() => setCollapsed(new Set(collectIds(tree).filter((i) => i !== tree.id)))}
            >
              {t('collapseAll')}
            </Btn>
            {isAdminStore && <Btn onClick={() => setAdminMode(false)}>Exit Admin Mode</Btn>}
          </Flexbox>
        }
      />

      {serverForbiddenReason && (
        <Card style={{ backgroundColor: 'var(--ant-color-warning-bg)' }}>
          <Flexbox horizontal align="center" gap={8}>
            <Icon icon={Lock} style={{ color: 'var(--ant-color-warning)' }} />
            <span style={{ fontSize: 13 }}>
              Displaying synchronized workbench System Tree. Server live inspector:{' '}
              {serverForbiddenReason}
            </span>
          </Flexbox>
        </Card>
      )}

      {/* Summary Rollup Strip */}
      <div
        style={{
          display: 'grid',
          gap: 12,
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        }}
      >
        <Card style={{ gap: 4, padding: '12px 16px' }}>
          <span style={{ ...styles.muted, fontSize: 12 }}>Total Tree Nodes</span>
          <strong style={{ fontSize: 18 }}>{countNodes(tree)}</strong>
        </Card>
        <Card style={{ gap: 4, padding: '12px 16px' }}>
          <span style={{ ...styles.muted, fontSize: 12 }}>PostgreSQL Missions</span>
          <strong style={{ fontSize: 18 }}>{data.missions.length}</strong>
        </Card>
        <Card style={{ gap: 4, padding: '12px 16px' }}>
          <span style={{ ...styles.muted, fontSize: 12 }}>Total Tokens Rolled Up</span>
          <strong style={{ fontSize: 18 }}>{tree.tokens.toLocaleString()}</strong>
        </Card>
        <Card style={{ gap: 4, padding: '12px 16px' }}>
          <span style={{ ...styles.muted, fontSize: 12 }}>Total Cost Rolled Up</span>
          <strong style={{ fontSize: 18 }}>{formatUsd(tree.costUsd)}</strong>
        </Card>
      </div>

      {/* Hierarchical Tree Diagram */}
      <Card style={{ padding: 24 }}>
        <TreeBranchNode
          collapsed={collapsed}
          depth={0}
          isLast={true}
          node={tree}
          toggle={toggle}
          onChat={chatWithAgent}
        />
      </Card>
    </Page>
  );
};

export default CaoTree;
