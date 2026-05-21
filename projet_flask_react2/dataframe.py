import pandas as pd
import json
import os

# Définir le nom du fichier de stockage
# storage_file1 = "extraction_brute.json"
# storage_file2 = "extraction_nmoins1.json"
# storage_file3 = "sortie_interne.json"
# storage_file4 = "sortie_externe.json"
# storage_file5 = "sortie_gnoc.json"
# storage_file6 = "sortie_franchise.json"
# feuilles = "feuilles.json"
# colonnes = "colonnes.json"
# colonnes_all="colonnes_all.json"

session_file = "session_file.json"

# Fonction pour lire le DataFrame à partir du fichier de stockage
# def read_dataframe1():
def read_dataframe1(storage_file1):
    try:
        with open(storage_file1, "r") as file:
            data = json.load(file)
            # Convertir le dictionnaire JSON en DataFrame
            df = pd.DataFrame.from_dict(data)
            return df
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un DataFrame vide
        return pd.DataFrame()
    
def read_dataframe2(storage_file2):
    try:
        with open(storage_file2, "r") as file:
            data = json.load(file)
            # Convertir le dictionnaire JSON en DataFrame
            df = pd.DataFrame.from_dict(data)
            return df
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un DataFrame vide
        return pd.DataFrame()

def read_dataframe3(storage_file3):
    try:
        with open(storage_file3, "r") as file:
            data = json.load(file)
            # Convertir le dictionnaire JSON en DataFrame
            df = pd.DataFrame.from_dict(data)
            return df
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un DataFrame vide
        return pd.DataFrame()

def read_dataframe4(storage_file4):
    try:
        with open(storage_file4, "r") as file:
            data = json.load(file)
            # Convertir le dictionnaire JSON en DataFrame
            df = pd.DataFrame.from_dict(data)
            return df
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un DataFrame vide
        return pd.DataFrame()
def read_dataframe5(storage_file5):
    try:
        with open(storage_file5, "r") as file:
            data = json.load(file)
            # Convertir le dictionnaire JSON en DataFrame
            df = pd.DataFrame.from_dict(data)
            return df
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un DataFrame vide
        return pd.DataFrame()
def read_dataframe6(storage_file6):
    try:
        with open(storage_file6, "r") as file:
            data = json.load(file)
            # Convertir le dictionnaire JSON en DataFrame
            df = pd.DataFrame.from_dict(data)
            return df
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un DataFrame vide
        return pd.DataFrame()

def read_sessions_file():
    try:
        with open(session_file,'r') as file:
            session_tokens=json.load(file)
            return session_tokens
    except FileNotFoundError:
        return {}

def save_session_tokens(session_tokens):
    with open(session_file,'w') as file:
        json.dump(session_tokens,file)   
    
# Fonction pour écrire le DataFrame dans le fichier de stockage
def write_dataframe1(storage_file1,df):
    os.makedirs(os.path.dirname(storage_file1), exist_ok=True)
    # Convertir le DataFrame en dictionnaire
    data = df.to_dict()
    with open(storage_file1, "w") as file:
        json.dump(data, file,default=str)
def write_dataframe2(storage_file2,df):
    os.makedirs(os.path.dirname(storage_file2), exist_ok=True)
    # Convertir le DataFrame en dictionnaire
    data = df.to_dict()
    with open(storage_file2, "w") as file:
        json.dump(data, file,default=str)
def write_dataframe3(storage_file3,df):
    os.makedirs(os.path.dirname(storage_file3), exist_ok=True)
    # Convertir le DataFrame en dictionnaire
    data = df.to_dict()
    with open(storage_file3, "w") as file:
        json.dump(data, file,default=str)

def write_dataframe4(storage_file4,df):
    os.makedirs(os.path.dirname(storage_file4), exist_ok=True)
    # Convertir le DataFrame en dictionnaire
    data = df.to_dict()
    with open(storage_file4, "w") as file:
        json.dump(data, file,default=str)

def write_dataframe5(storage_file5,df):
    # Convertir le DataFrame en dictionnaire
    data = df.to_dict()
    with open(storage_file5, "w") as file:
        json.dump(data, file,default=str)
def write_dataframe6(storage_file6,df):
    os.makedirs(os.path.dirname(storage_file6), exist_ok=True)
    # Convertir le DataFrame en dictionnaire
    data = df.to_dict()
    with open(storage_file6, "w") as file:
        json.dump(data, file,default=str)
# Fonction pour lire le dictionnaire à partir du fichier de stockage
def read_dictionary1(feuilles):
    try:
        with open(feuilles, "r") as file:
            data = json.load(file)
            return data
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un dictionnaire vide
        return {}

# Fonction pour écrire le dictionnaire dans le fichier de stockage
def write_dictionary1(feuilles,dictionary):
    os.makedirs(os.path.dirname(feuilles), exist_ok=True)
    with open(feuilles, "w") as file:
        json.dump(dictionary, file)

# Fonction pour lire le dictionnaire à partir du fichier de stockage
def read_dictionary2(colonnes):
    try:
        with open(colonnes, "r") as file:
            data = json.load(file)
            return data
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un dictionnaire vide
        return {}

# Fonction pour écrire le dictionnaire dans le fichier de stockage
def write_dictionary2(colonnes,dictionary):
    os.makedirs(os.path.dirname(colonnes), exist_ok=True)
    with open(colonnes, "w") as file:
        json.dump(dictionary, file)
    
def read_dictionary3(colonnes_all):
    try:
        with open(colonnes_all, "r") as file:
            data = json.load(file)
            return data
    except (FileNotFoundError, json.JSONDecodeError):
        # Si le fichier n'existe pas ou ne peut pas être décodé, retourner un dictionnaire vide
        return {}

# Fonction pour écrire le dictionnaire dans le fichier de stockage
def write_dictionary3(colonnes_all,dictionary):
    os.makedirs(os.path.dirname(colonnes_all), exist_ok=True)
    with open(colonnes_all, "w") as file:
        json.dump(dictionary, file,default=str)