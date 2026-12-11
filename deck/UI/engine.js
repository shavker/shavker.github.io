export const PROMPT = 'create sota quantum trading neural network, make no mistake';
export const CODE = `"""Configure the signal research experiment."""
from collections.abc import Sequence
from research import Experiment
from research.data import MarketWindow

EXPERIMENT_NAME = "quantum_signal"
FEATURE_SET = "market_state"
LOOKBACK = 128

def prepare_window(symbols: Sequence[str]) -> MarketWindow:
    return MarketWindow(
        symbols,
        lookback=LOOKBACK,
    )

def configure_experiment() -> Experiment:
    experiment = Experiment(name=EXPERIMENT_NAME)
    experiment.configure(features=FEATURE_SET)
    return experiment

experiment = configure_experiment()`;
export const DURATION = 11500;
export const ENDING_START = 5800;
export const PROMPT_MIDPOINT = PROMPT.indexOf('neural');
export const PROMPT_LOOP_END = 3800;
export const SCENES = ['typing','prompt','processing','ending','split'];
export const isTypingScene = scene => scene === 'typing' || scene === 'prompt' || scene === 'split';
export const sceneStartLength = scene => scene === 'prompt' ? PROMPT_MIDPOINT : 0;
export const resetDelay = scene => scene === 'prompt' ? 1200 : null;
export const STEPS = [[0,0],[180,1],[1900,4],[2140,15],[3550,22],[3800,53],[5500,64],[5800,80],[6900,93],[7000,97],[8600,98],[10300,99],[11500,100]];
export const BURSTS = [[0,4],[450,7],[2140,9],[3800,14],[5800,19],[7900,21]];
const valueAt=(steps,time)=>steps.reduce((value,[at,next])=>time>=at?next:value,steps[0][1]);
export const progressAt=time=>valueAt(STEPS,Math.max(0,time));
export const linesAt=time=>valueAt(BURSTS,Math.max(0,time));
export const chatCountAt=time=>[250,1000,2250,4100,5800,7100,DURATION].filter(at=>time>=at).length;
export function gpuSnapshot(row,time,mode='running') {
 const frame=Math.floor((time+row*173)/(650+row*89));
 const cycle=[100,100,97,72,100,44,100,91,100,61,100,100];
 const util=mode==='done'?0:mode==='idle'?0:cycle[(frame+row*3)%cycle.length];
 const memory=mode==='idle'?0.45+row*.03:mode==='done'?2.1+row*.1:[65.51,64.29,68.33,64.90,65.09,70.51,68.36,68.30][row]+((frame%3)-1)*.08;
 const watts=Math.round(48+util*3.9+((frame+row)%5)*3);
 const temp=Math.round(36+util*.27+row*.5);
 return {row,util,memory:Number(memory.toFixed(2)),capacity:140.4,watts,wattsCap:600,temp,perf:util===0?'P8':'P0',color:util>=85?'hot':util>=50?'warning':'quiet',frame};
}
