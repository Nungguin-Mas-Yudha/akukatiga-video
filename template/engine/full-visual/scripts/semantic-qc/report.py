"""Advisory verdicts: low confidence is review, never automatic pass."""
def classify(answers, rubric, config):
    rows = []
    for item in rubric:
        name = item["id"]
        answer = answers[name]
        p, c = answer["probability_yes"], answer["confidence"]
        if c < config["min_confidence"]:
            status = "REVIEW"
        elif p >= config["pass_probability"]:
            status = "PASS"
        elif p <= config["fail_probability"]:
            status = "REVISE"
        else:
            status = "REVIEW"
        rows.append({"id": name, "question": item["question"], "yes": item.get("yes"), "no": item.get("no"), **answer, "status": status})
    verdict = "REVISE" if any(x["status"] == "REVISE" for x in rows) else (
        "REVIEW" if any(x["status"] == "REVIEW" for x in rows) else "PASS")
    return verdict, rows

def markdown(report):
    lines = ["# Semantic QC (advisory)", "", f"**{report['status']}** | {report['model']} | stage {report['stage']}",
             "", "Evidence: " + ", ".join(report["evidence"]), "",
             "| Check | P(yes) | Confidence | Result |", "|---|---:|---:|---|"]
    for row in report["checks"]:
        lines.append(f"| {row['question']} | {row['probability_yes']:.2f} | {row['confidence']:.2f} | {row['status']} |")
    for row in report["checks"]:
        if row["status"] != "PASS":
            lines += ["", f"**{row['id']}** · {row['status']}", f"- YA: {row['yes']}", f"- TIDAK: {row['no']}"]
    lines += ["", "Not a substitute for deterministic QC, source verification, or creator approval.", ""]
    return "\n".join(lines)
