import pandas as pd
from slugify import slugify
import Levenshtein
from fuzzywuzzy import fuzz
from datestring import *
#####Extraction du fichier excel

def concateur_col(df,col1,col2):
    def concateur(row, col1,col2):
            if row[col1]=='' and row[col2]=='':
                return ''
            elif row[col1]=='':
                return row[col2]
            elif row[col2]=='':
                return row[col1]
            else:
                return row[col1]+""+str(row[col2])
    return df.apply(concateur(col1,col2),axis=1)

def compare_strings(string1, string2):
    distance = Levenshtein.distance(string1, string2)
    similarity_ratio = fuzz.token_set_ratio(string1, string2, force_ascii=False)

    # Effectuer des calculs supplémentaires ou appliquer des ajustements en fonction de vos besoins
    return  distance,similarity_ratio


def research_column(chaine,motifs):
    nb_motifs_found=0
    for motif in motifs:
        motif=slugify(motif.strip())
        chaine=slugify(chaine.strip())
        d,s=compare_strings(chaine,motif)
        if(len(motifs)==1):
            if(d==0 and s==100):
                return True
            elif(s==100 and len(motif)<len(chaine) ):
                return False
        else:
            if(s>75 and d<3):
                return True
            if(s>75):
                nb_motifs_found+=1
    if nb_motifs_found>=2:
        return True
    return False

#couche APP
def rewriteextractionapp(colonnes_alli):
    matches={}
    # colonnes_utiles=["LOGIN","CUID","NOM","PRENOMS","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","Attributs",'Valeur application']
    # Récupère le fichier Excel
    # extraction_origine = pd.read_excel(filename,sheet_name=sheetname)
    # Récupère les en-têtes du fichier
    # excel_headers = extraction_origine.columns.values.tolist()
    #constitution du dataframe de travail
    df_work=pd.DataFrame()
    for header in colonnes_alli:
        if research_column(header,['OPNAME','LOGIN JADE','LOGIN_ID','login','username','User Name','USER_NAME','USER_CODE']):
            # df_work['LOGIN']=extraction_origine[header]
            matches['LOGIN']=header
        if research_column(header,['CUID AD','CUID']):
            matches['CUID']=header
            # df_work['CUID']=extraction_origine[header]
        if research_column(header,['Statut AD','State','ETAT_USER','STATUT_COMPTE','Disable Account','Account Statut','Status','STATUT']):
            matches['STATUT']=header
            # df_work['STATUT']=extraction_origine[header].apply(lambda x: x.lower() if type(x)==str else x)
        if research_column(header,['PROFIL','ROLE','PROFILE BSCS']):
            matches['PROFIL']=header
            # df_work['PROFIL']=extraction_origine[header]
        if research_column(header,['DATE_CREATION','CREATED_D','DATE','CREATION','created']):
            matches['DATE_CREATION']=header
            # df_work['DATE_CREATION']=pd.to_datetime(extraction_origine[header], errors='coerce').fillna(0)
        if research_column(header,['LAST_LOGOUT_TIME','DATE DERNIERE CONNECTION','DATE_DERNIERE_CONNECTION','DERNIERE_DATE_CONNEXION','LAST_LOGIN','DATE','DERNIERE','CONNEXION']):
            matches['DATE_DE_DERNIERE_CONNEXION']=header
            # df_work['DATE_DE_DERNIERE_CONNEXION']=pd.to_datetime(extraction_origine[header])
        if research_column(header,['DATE_DESACTIVATION','DATE_ACTIV_DESACTIV_SECU','DATE_AJOUT','DATE','desactivation']):
            matches['DATE_DESACTIVATION']=header
            # df_work['DATE_DESACTIVATION']=pd.to_datetime(extraction_origine[header])
        if research_column(header,['nom','lastname','utilisateur','user']) :
            matches['NOM']=header
            # df_work['NOM']=extraction_origine[header]
        if research_column(header,['prenom','firstname']) :
            matches['PRENOMS']=header
            # df_work['PRENOMS']=extraction_origine[header]
        if research_column(header,['NOM_PRENOM','Displayname','nom complet','NOM AFFICHE']):
            matches['NOM_COMPLET']=header
            # df_work['NOM_COMPLET']=extraction_origine[header]
        if research_column(header,['Attributs']):
                    matches['Attributs']=header
                    # df_work['Attributs']=extraction_origine[header]
        if research_column(header,['Valeur application']):
            matches['Valeur application']=header
            # df_work['Valeur application']=extraction_origine[header]
        # for i  in colonnes_utiles:
        #     if i not in list(matches.keys()):
        #         matches[i]='-'
    return [df_work,matches]

def rewritesheet(sheet_names,sheetnames):
    # excel_file = pd.ExcelFile(filename)
    feuilles =sheet_names
    real_sheet={}
    nb_motifs_found=0
    for feuille in feuilles:
        feuille0=feuille
        for sheetname in sheetnames: 
            feuille=slugify(feuille.strip())
            sheetname=slugify(sheetname.strip())
            d,s=compare_strings(feuille,sheetname)
            if(len(sheetnames)==1):
                if(d==0 and s==100):
                    return feuille0                         
            else:
                if(len(feuille)>len(sheetname) and s==100):
                    nb_motifs_found+=0.5  
                elif(s>95):
                    nb_motifs_found+=1
        
        real_sheet[feuille0]=nb_motifs_found
        nb_motifs_found=0
    # print(real_sheet)
    return max(real_sheet,key=real_sheet.get)

def rewritesortie(filename,sheetname):
    matches={}
    # Récupère le fichier Excel
    extraction_origine = pd.read_excel(filename,sheet_name=sheetname)
    # Récupère les en-têtes du fichier
    excel_headers = extraction_origine.columns.values.tolist()
    #constitution du dataframe de travail
    df_work=pd.DataFrame()
    for header in excel_headers:
        if research_column(header,['Login','Login AD','CODE_UTILISATEUR']):
            matches['Login AD']=header
            # df_work['Login AD']=extraction_origine[header]
        if research_column(header,['CUID','CUID AD','Cuid AD']):
            matches['CUID']=header
            # df_work['CUID']=extraction_origine[header]
        if research_column(header,['Date de départ société','FormatEndDate']):
            matches['DATE_DEPART']=header
            # df_work['DATE_DEPART']=extraction_origine[header]
        if research_column(header,['nom','lastname',]) :
            matches['NOM']=header
            # df_work['NOM']=extraction_origine[header]
        if research_column(header,['prenom','firstname']) :
            matches['PRENOMS']=header
            # df_work['PRENOMS']=extraction_origine[header]
        if research_column(header,['Display Name','nom complet']):
            matches['NOM_COMPLET']=header
            # df_work['NOM_COMPLET']=extraction_origine[header]
        if research_column(header,['Attributs']):
                matches['Attributs']=header
                # df_work['Attributs']=extraction_origine[header]
        if research_column(header,['Valeur application']):
            matches['Valeur application']=header
            # df_work['Valeur application']=extraction_origine[header]
    return [df_work,matches]

#couche BD
def rewriteextractionbd(colonnes_alli):
    matches={}
    #constitution du dataframe de travail
    df_work=pd.DataFrame()
    for header in colonnes_alli:
        if research_column(header,['UserName','user','USERNAME','sv_username','NAME','NVARCHAR']):
            matches['LOGIN']=header
        if research_column(header,['created','DATE CREATION','i_status']):
            matches['DATE_CREATION']=header
        if research_column(header,['profile','ROLE']):
            matches['PROFIL']=header
        if research_column(header,['Account Status', 'statut']):
            matches['STATUT']=header
        if research_column(header,['LastLogin','Last','Login']):
            matches['DATE_DE_DERNIERE_CONNEXION']=header
        if research_column(header,['Lock Date']):
            matches['DATE_DESACTIVATION']=header
        if research_column(header,['Ressource']):
            matches['RESOURCE']=header
        if research_column(header,['Limit']):
            matches['LIMIT']=header
        if research_column(header,['Description']):
            matches['NOM_COMPLET']=header
        if research_column(header,['Attributs']):
            matches['Attributs']=header
        if research_column(header,['Valeur application']):
            matches['Valeur application']=header
    return [df_work,matches]
#couche OS
def rewriteextractionos(colonnes_all):
    matches={}
    #constitution du dataframe de travail
    df_work=pd.DataFrame()
    for sheetname in colonnes_all.keys():        
        for header in colonnes_all[sheetname]:
            if research_column(header,['login']):
                # df_work['LOGIN']=extraction_origine[header]
                matches['LOGIN']=header
            if research_column(header,['repertoire personnel']):
                matches['PROFIL']=header
                # df_work['PROFIL']=extraction_origine[header]
            if research_column(header,['password']):
                matches['STATUT']=header
                # df_work['STATUT']=pd.merge(df_work,extraction_origine,left_on='LOGIN', right_on='Username', how='left')[header].apply(lambda x: 'actif' if x not in ['*','!!']  else 'inactif')
                # df_work['STATUT']=extraction_origine[df_work['LOGIN'].isin(extraction_origine['extraction_origine'])][header]
            if research_column(header,['derniere']) :
                # df_work['DATE_DE_DERNIERE_CONNEXION']=pd.merge(df_work,extraction_origine,left_on='LOGIN', right_on='Utilisateur', how='left')[header]
                # df_work['DATE_DE_DERNIERE_CONNEXION']=df_work['DATE_DE_DERNIERE_CONNEXION'].apply(stringtodate)
                matches['DATE_DE_DERNIERE_CONNEXION']=header
            if research_column(header,['Nom du serveur']):
                matches['Nom du serveur']=header
                # df_work['Nom du serveur']=extraction_origine[header]
            # if 'Nom du serveur' in  excel_headers:
            #     # df_work['CONCATEUR_LOGIN_SERVEUR']=concateur_col(df_work,'Nom du serveur','LOGIN')
            #     # extraction_origine['CONCATEUR_LOGIN_SERVEUR']=concateur_col(extraction_origine,'Nom du serveur','Utilisateur', on='CONCATEUR_LOGIN_SERVEUR')
            #     df_work['DATE_DE_DERNIERE_CONNEXION']=pd.merge(df_work,extraction_origine,on='CONCATEUR_LOGIN_SERVEUR', right_on='Username', how='left')[header] 
            #     #df_work['DATE_DE_DERNIERE_CONNEXION']=extraction_origine[df_work['LOGIN'].isin(extraction_origine['Utilisateur'].tolist())][header]
            if research_column(header,['Description']):
                matches['NOM_COMPLET']=header
                # df_work['NOM_COMPLET']=extraction_origine[header]
            if research_column(header,['Attributs']):
                matches['Attributs']=header
                # df_work['Attributs']=extraction_origine[header]
            if research_column(header,['Valeur application']):
                matches['Valeur application']=header
                # df_work['Valeur application']=extraction_origine[header]
    return [df_work,matches]

#réécriture  du fichier excel de travail
def rewritefinal(colonnes,filename,sheetname):
    df=pd.read_excel(filename,sheet_name=sheetname)
    df.columns = [col.strip() for col in df.columns]
    df_work=pd.DataFrame()
    for cle,valeur in colonnes.items():
        # print(colonnes.items())
        if valeur !='-'  and valeur in df.columns:
            if cle == 'STATUT':
                df_work[cle]=df[valeur.strip()].apply(lambda x: x.lower().strip() if type(x)==str else x)
                # print(df_work['STATUT'])
            else:
                # print(f'({cle};{valeur})')
                df_work[cle]=df[valeur.strip()].apply(lambda x: x.strip() if type(x)==str else x)
    return df_work

def rewritefinal2(colonnes,filename,sheetnames):
    df_work=pd.DataFrame()
    for i in sheetnames:
        df=pd.read_excel(filename,sheet_name=i)
        df.columns = [col.strip() for col in df.columns]
        # print(colonnes)
        for j in colonnes:
            for cle,valeur in j.items():
                if valeur !='-' and valeur in df.columns:
                    if cle == 'STATUT':
                        df_work[cle]=df[valeur.strip()].apply(lambda x: x.lower() if type(x)==str else x)
                        df_work[cle]=df[valeur.strip()].apply(lambda x: 'actif' if x not in ['*','!!','NP','*LK*']  else 'inactif')
                    elif cle == 'DATE_DE_DERNIERE_CONNEXION':
                        df_work[cle]=df[valeur.strip()].apply(stringtodate)
                    else:
                        df_work[cle]=df[valeur.strip()].apply(lambda x: x.strip() if type(x)==str else x)
    return df_work


