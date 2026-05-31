import hashlib
import json
import time

def generate_evidence_report(file_path, risk_data, owner="Anonymous"):
    """
    Creates a JSON report for a given media file.
    Includes SHA-256 hash for integrity verification.
    """
    
    # 1. Hashing
    sha256 = hashlib.sha256()
    with open(file_path, "rb") as f:
        while chunk := f.read(8192):
            sha256.update(chunk)
    file_hash = sha256.hexdigest()
    
    # 2. Timestamp
    timestamp = time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime())
    
    # 3. Report Structure
    report = {
        "report_id": hashlib.md5(f"{file_hash}{timestamp}".encode()).hexdigest(),
        "timestamp": timestamp,
        "file_hash": file_hash,
        "owner": owner,
        "media_analysis": risk_data,
        "integrity_check": "VALID",
        "blockchain_status": "PENDING (Mock)" # In future, add TX ID here
    }
    
    return report

def verify_evidence(file_path, expected_hash):
    """Verifies if file has been tampered with."""
    sha256 = hashlib.sha256()
    with open(file_path, "rb") as f:
        while chunk := f.read(8192):
            sha256.update(chunk)
    current_hash = sha256.hexdigest()
    
    return current_hash == expected_hash
