<p align="center">
  <img src="assets/figures/github_teaser.png" width="650px"/>
</p>

<h1 align="center">DRIFT: A Residual Flow Adapter for Decoding Continuous Outputs in Vision-Language Models</h1>

<p align="center">
  <a href="https://arxiv.org/abs/2606.05758"><img src="https://img.shields.io/badge/arXiv-2606.05758-red"></a>
  <a href="https://dragonlzm.github.io/DRIFT/"><img src="https://img.shields.io/badge/Project-Page-brightgreen"></a>
  <img src="https://img.shields.io/badge/Code-Coming%20Soon-blue" alt="Code coming soon">
  <a href="https://dragonlzm.github.io/DRIFT/#video"><img src="https://img.shields.io/badge/Overview-2%3A48-teal" alt="Watch the 2:48 overview"></a>
</p>

<p align="center">
  <a href="https://dragonlzm.github.io/zhuomingliu.github.io/">Zhuoming Liu</a><sup>1*</sup>, <a href="https://jonneslin.github.io/">Jinhong Lin</a><sup>1*</sup>, <a href="https://scholar.google.com/citations?user=jLGzlMEAAAAJ&amp;hl=en">Kwan Man Cheng</a><sup>1*</sup>, <a href="https://lzhangbj.github.io/">Lin Zhang</a><sup>1</sup>, <a href="https://scholar.google.com/citations?user=KRm87PsAAAAJ">Shayok Bagchi</a><sup>2</sup>, <a href="https://scholar.google.com/citations?user=_y-8nrcAAAAJ">Yin Li</a><sup>1</sup>
  <p align="center"><sup>1</sup>University of Wisconsin-Madison <sup>2</sup>West Lafayette Jr./Sr. High School  <sup>*</sup>Co-first Author</p> 
</p>



## Introduction

DRIFT is a general framework for adapting pretrained vision-language models (VLMs) to tasks that require precise continuous outputs. Many modern VLMs decode discrete tokens, which works well for language-style interfaces but is poorly suited for continuous quantities such as temporal boundaries, spatial coordinates, and robotic control actions.

DRIFT combines a base predictor, which provides a coarse estimate of the target output, with a residual flow refinement module based on flow matching. Instead of learning a global output distribution from scratch, DRIFT models a localized residual distribution around a strong prior, simplifying optimization while preserving the knowledge acquired during pretrained VLM training.

## Highlights

- **Continuous decoding for VLMs:** Adapts discrete autoregressive vision-language backbones to precise continuous prediction tasks.
- **Residual flow refinement:** Uses flow matching to iteratively refine coarse predictions rather than replacing the pretrained model interface.
- **Broad task coverage:** Prepared for VLA, temporal video grounding, and spatial grounding demonstrations.

## Project Page

[Watch the 2:48 overview](https://dragonlzm.github.io/DRIFT/#video) · [Method](https://dragonlzm.github.io/DRIFT/#method) · [Benchmarks](https://dragonlzm.github.io/DRIFT/#performance) · [Examples](https://dragonlzm.github.io/DRIFT/#qualitative)

The [overview video](https://huggingface.co/datasets/zhuomingliu/DRIFT-media) is hosted on Hugging Face. Training code and checkpoints are forthcoming.

## Citation

```bibtex
@article{drift2026,
  title={DRIFT: A Residual Flow Adapter for Decoding Continuous Outputs in Vision-Language Models},
  author={Liu, Zhuoming and Lin, Jinhong and Cheng, Kwan Man and Zhang, Lin and Bagchi, Shayok and Li, Yin},
  journal={arXiv preprint arXiv:2606.05758},
  eprint={2606.05758},
  archivePrefix={arXiv},
  year={2026}
}
```

## Contact
Zhuoming Liu (zliu2346@wisc.edu)
