import { DIALOGUE_NODES } from '../data/dialogue';
import { DialogueChoice, DialogueNode } from '../types/game';
import { InvestigationSystem } from './InvestigationSystem';

export class DialogueSystem {
  private activeNode: DialogueNode | null = null;
  private lineIndex = 0;

  constructor(private investigation: InvestigationSystem) {}

  start(nodeId: string): DialogueNode | null {
    const node = DIALOGUE_NODES[nodeId];
    if (!node) return null;
    this.activeNode = node;
    this.lineIndex = 0;
    this.applyNodeEffects(node);
    return node;
  }

  getState(): { node: DialogueNode; lineIndex: number; isLastLine: boolean } | null {
    if (!this.activeNode) return null;
    return {
      node: this.activeNode,
      lineIndex: this.lineIndex,
      isLastLine: this.lineIndex >= this.activeNode.lines.length - 1,
    };
  }

  advance(): { closed: boolean; node: DialogueNode | null; lineIndex: number } {
    if (!this.activeNode) return { closed: true, node: null, lineIndex: 0 };

    if (this.lineIndex < this.activeNode.lines.length - 1) {
      this.lineIndex += 1;
      return { closed: false, node: this.activeNode, lineIndex: this.lineIndex };
    }

    if (this.activeNode.choices && this.activeNode.choices.length > 0) {
      return { closed: false, node: this.activeNode, lineIndex: this.lineIndex };
    }

    this.activeNode = null;
    this.lineIndex = 0;
    return { closed: true, node: null, lineIndex: 0 };
  }

  choose(choice: DialogueChoice): DialogueNode | null {
    if (choice.setsFlag) this.investigation.setFlag(choice.setsFlag);
    if (choice.grantsEvidence) this.investigation.grantEvidence(choice.grantsEvidence);
    return this.start(choice.nextNodeId);
  }

  close(): void {
    this.activeNode = null;
    this.lineIndex = 0;
  }

  private applyNodeEffects(node: DialogueNode): void {
    if (node.setsFlag) this.investigation.setFlag(node.setsFlag);
    if (node.grantsEvidence) this.investigation.grantEvidence(node.grantsEvidence);
    if (node.unlocksArea) this.investigation.unlockArea(node.unlocksArea);
  }
}

