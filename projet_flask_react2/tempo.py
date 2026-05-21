import pandas as pd
import openpyxl
from rewrite import *
from datestring import *
from datetime import datetime
import json
from model import StrategieDEchantillonnage,StrategieDeMdp
# from app import app
import re



#liste répétitive
liste_des_actives=['actif',1,'Enabled','enabled','active','open','OPEN','y']
liste_des_inactives=['inactif',0,'Disabled','disabled','inactive','desactive','deactive','n','expired','EXPIRED & LOCKED', 'EXPIRED','expired & locked','expired(grace)','expired & locked(timed)']

def echantillonneur(nb_popu):
    # with app.app_context():
    strag_echan=StrategieDEchantillonnage.query.get(2)
    plages=strag_echan.plages.values()
    nb_ech=0
    for i in plages:
        if nb_popu>=i[0] and (i[1]==0 or nb_popu<=i[1]):
            nb_ech=i[2]
    return nb_ech

def col_checker(df,liste_col):
    result_test={}
    for x in liste_col:
        result_test[x]=True if (x in df.columns.values.tolist()) else False
    return result_test

def limitate(df,liste_col):
    result_test=col_checker(df,liste_col)
    r,s=True,[]
    if not all(result_test.values()):
        s=[k for k,v in result_test.items() if v==False]
        r=False
    return [r,s]  

def sheet_name(filename,liste_sheet):
    excel_file = pd.ExcelFile(filename)
    feuilles = excel_file.sheet_names
    result_test={}
    for x in liste_sheet:
        result_test[x]=True if (x in feuilles) else False
    excel_file.close()
    return result_test      

#####CONTROLE CREATION
def ctrl_creation(extraction_brute,extraction_nmoins1,feuilles,colonnes,couche,filename,datedebut, datefin):
    nb_population=0
    nb_echantillonnage=0
    population=None
    echantillonnage=None
    new_account2=pd.DataFrame()
    #formatage de la colonne DATE_CREATION
    #extraction_brute['DATE_CREATION']=pd.to_datetime(extraction_brute['DATE_CREATION'])
    # try:
        # if couche ==1:
        #     # sheet_name1=rewritesheet(filename,['extraction_brute','extraction','brute'])
        #     # sheet_name2=rewritesheet(filename,['extraction_precedente','Extraction précédente','precedente','extraction'])
        #     # extraction_brute=rewriteextractionapp(filename,sheet_name1)[0]
               
            
        # elif couche==2:
        #     sheet_name1=rewritesheet(filename,['DBA_USERS=>DBUDATA','DBUDATA','extraction_brute','extraction','brute','DBU'])
        #     extraction_brute=rewriteextractionbd(filename,sheet_name1)[0]
            
        #     sheet_name2=rewritesheet(filename,['precedente','extraction','DBUDATA','DBU','DBU Data'])
        #     extraction_nmoins1=rewriteextractionbd(filename,sheet_name2)[0]

        #     if 'DATE_CREATION' in list(extraction_brute.columns):
        #         new_account2=extraction_brute[(extraction_brute["DATE_CREATION"]>=datedebut) & (extraction_brute["DATE_CREATION"]<=datefin)]
        #     else:
        #         new_account2=extraction_brute[~extraction_brute['LOGIN'].isin(extraction_nmoins1['LOGIN'])].dropna(subset='LOGIN')
                
            
        # elif couche==3:
        #     sheet_name1=rewritesheet(filename,['Control 1','etc passwd','Control1 etc passwd'])
        #     sheet_name2=rewritesheet(filename,['Control 8','etc shadow','Control8 etc shadow'])
        #     sheet_name3=rewritesheet(filename,['Control 3','etc lastlog','Control3 etc laslog'])
        #     sheet_name4=rewritesheet(filename,['Control 1','etc passwd','N-1','prec','précédent'])
            
        #     sheet_name5=rewritesheet(filename,['Control 8','etc shadow','N-1','prec','precedent'])
            
        #     extraction_brute=rewriteextractionos(filename,[sheet_name1,sheet_name2,sheet_name3])[0]
        #     extraction_nmoins1=rewriteextractionos(filename,[sheet_name4,sheet_name5])[0]
            
        #     new_account2=extraction_brute[~extraction_brute['LOGIN'].isin(extraction_nmoins1['LOGIN'].tolist())].dropna(subset='LOGIN')
        # if couche !=3:
        #     extraction_brute=rewritefinal(colonnes=colonnes['extraction_brute'],filename=filename,sheetname=feuilles['extraction_brute'])
        #     extraction_nmoins1=rewritefinal(colonnes=colonnes['extraction_precedente'],filename=filename,sheetname=feuilles['extraction_precedente'])
        # else : 
        #     extraction_brute=rewritefinal2([colonnes['Control 1'],colonnes['Control 8']],filename,[feuilles['Control 1'],feuilles['Control 8']])
        #     extraction_nmoins1=rewritefinal2([colonnes['Control 1 N-1'],colonnes['Control 8 N-1']],filename,[feuilles['Control 1 N-1'],feuilles['Control 8 N-1']])
        #     # extraction_nmoins1=rewriteextractionapp(filename,sheet_name2)[0]
    if 'DATE_CREATION' in extraction_brute.columns.values.tolist():        
        extraction_brute['DATE_CREATION']=pd.to_datetime(extraction_brute['DATE_CREATION'], errors='coerce')
        # extraction_brute['DATE_CREATION']=pd.to_datetime(extraction_brute['DATE_CREATION'], errors='coerce').fillna(pd.to_datetime('1970-01-02'))
        new_account2=extraction_brute[(extraction_brute['DATE_CREATION']>=datedebut) & (extraction_brute['DATE_CREATION']<=datefin)]
    else:
        # print(extraction_brute['LOGIN'])
        new_account2=extraction_brute[~extraction_brute['LOGIN'].isin(extraction_nmoins1['LOGIN'].tolist())].dropna(subset='LOGIN')
    # test_limitation=limitate(extraction_brute,['LOGIN'])
    # if test_limitation[0] and  (sheet_name1 != None and sheet_name2 != None):
        #Suppression de logins doublés
    new_account2=new_account2.drop_duplicates(subset='LOGIN', keep='first')
        #population trouvée
        # new_account=extraction_brute.loc[condition]
        #nombre de la population
    nb_population = new_account2.shape[0]
        #nombre d'echantillonnage à prendre
    nb_echantillonnage = echantillonneur(nb_population)
        #population echantillonnée
    echantillonnage=new_account2.sample(n = nb_population if nb_population<=nb_echantillonnage else nb_echantillonnage)
    
    return {'name_controle':'Contrôle création','nb_population':new_account2.shape[0],'population':json.loads(new_account2.to_json(date_format='iso',orient='records')),'nb_echantillonnage':nb_echantillonnage,'echantillonnage':json.loads(echantillonnage.to_json(date_format='iso',orient='records'))}
    # except AttributeError:
    #     return {'name_controle':'Contrôle création','nb_population':0,'population':None,'nb_echantillonnage':0,'echantillonnage':None,'limitation':None,'colonne_missing':'Erreur de couche'}
    # except KeyError:
    #     # test_limitation=limitate(extraction_brute,['LOGIN','DATE_CREATION'])
    #     if new_account2.shape[0]!=0:
    #         population=new_account2
    #     return {'name_controle':'Contrôle création','nb_population':new_account2.shape[0],'population':json.loads(population.to_json(date_format='iso',orient='records')),'nb_echantillonnage':nb_echantillonnage,'echantillonnage':json.loads(echantillonnage.to_json(date_format='iso',orient='records'))}
# print(ctrl_creation(1,'standard.xlsx',date_debut,date_fin))
##CONTROLE MODIF. PROFIL.

def ctrl_mofi_profil(extraction_brute,extraction_nmoins1,feuilles,colonnes,couche,filename):
    # modif_profil2=pd.DataFrame()
    def sep(string):
            # print(string)
            string=str(string)
            special_chars=[',']
            for char in special_chars:
                string=string.lower()
                string=string.replace(char,'-')
            return string
 
    def joindre(x):
            # if not type(x)==str:
            #     x=''
            return '-'.join(x)
    try:
        if(couche==1):
            # sheet_name1=rewritesheet(filename,['extraction_brute'])
            # extraction_brute=rewriteextractionapp(filename,sheet_name1)[0]
            # extraction_brute_c=extraction_brute

            #chargement de l'extraction N-1
            #extraction_nmoins1 = pd.read_excel('standard.xlsx',sheet_name='extraction_precedente')
            # sheet_name2=rewritesheet(filename,['extraction_precedente'])
            # extraction_nmoins1=rewriteextractionapp(filename,sheet_name2)[0]
            # extraction_brute=rewritefinal(colonnes['extraction_brute'],filename,feuilles['extraction_brute'])
            extraction_brute_c=extraction_brute.copy()
            extraction_brute_c=extraction_brute_c.dropna(subset=['PROFIL'])
            if 'STATUT' in extraction_brute.columns:
                extraction_brute_c=extraction_brute[extraction_brute['STATUT'].isin(liste_des_actives)].dropna(subset='LOGIN').copy()
            # extraction_nmoins1=rewritefinal(colonnes['extraction_precedente'],filename,feuilles['extraction_precedente'])
            extraction_nmoins1_c=extraction_nmoins1.copy()
            extraction_nmoins1_c=extraction_nmoins1_c.dropna(subset=['PROFIL'])
            # if 'STATUT' in extraction_nmoins1.columns:
            #     extraction_nmoins1_c=extraction_nmoins1[extraction_nmoins1['STATUT'].isin(liste_des_actives)].dropna(subset='LOGIN').copy()
        elif couche==2:
            # sheet_name1=rewritesheet(filename,['DBA_USERS=>DBUDATA','extraction_brute'])
            # extraction_brute=rewritefinal(colonnes['extraction_brute'],filename,feuilles['extraction_brute'])
            # extraction_brute=rewriteextractionbd(filename,sheet_name1)[0]
            extraction_brute_c=extraction_brute.copy()
            extraction_brute_c=extraction_brute_c.dropna(subset=['PROFIL'])
            if 'STATUT' in extraction_brute.columns:
                extraction_brute_c=extraction_brute_c[extraction_brute_c['STATUT'].isin(liste_des_actives)].dropna(subset='LOGIN').copy()
            #chargement de l'extraction N-1
            #extraction_nmoins1 = pd.read_excel('standard.xlsx',sheet_name='extraction_precedente')
            # sheet_name2=rewritesheet(filename,['extraction_precedente'])
            # extraction_nmoins1=rewriteextractionbd(filename,sheet_name2)[0]
            # extraction_nmoins1=rewritefinal(colonnes['extraction_precedente'],filename,feuilles['extraction_precedente'])
            extraction_nmoins1_c=extraction_nmoins1.copy()
            extraction_nmoins1_c=extraction_nmoins1_c.dropna(subset=['PROFIL'])
            if 'STATUT' in extraction_nmoins1.columns:
                extraction_nmoins1_c=extraction_nmoins1[extraction_nmoins1['STATUT'].isin(liste_des_actives)].dropna(subset='LOGIN').copy()
            
            
            
        elif couche==3:
            # sheet_name1=rewritesheet(filename,['Control 1',])
            # sheet_name2=rewritesheet(filename,['Control 8'])
            # extraction_brute=rewriteextractionos(filename,[feuilles['Control 1'],'Control 8'])[0]
            # extraction_brute=rewritefinal2([colonnes['Control 1'],colonnes['Control 8']],filename,[feuilles['Control 1'],feuilles['Control 8']])
            extraction_brute_c=extraction_brute.copy()
            extraction_brute_c=extraction_brute_c.dropna(subset=['PROFIL'])
            if 'STATUT' in extraction_brute_c.columns:
                extraction_brute_c=extraction_brute[~extraction_brute['STATUT'].isin(['*','!!'])][['LOGIN','PROFIL']].dropna(subset='LOGIN').copy()
            #chargement de l'extraction N-1
            #extraction_nmoins1 = pd.read_excel('standard.xlsx',sheet_name='extraction_precedente')
            # sheet_name3=rewritesheet(filename,['Control 1 N-1'])
            # sheet_name4=rewritesheet(filename,['Control 8 N-1'])
            # extraction_nmoins1=rewriteextractionos(filename,[feuilles['Control 1 N-1'],feuilles['Control 8 N-1']])[0]
            # extraction_nmoins1_c=rewritefinal2([colonnes['Control 1 N-1'],colonnes['Control 8 N-1']],filename,[feuilles['Control 1 N-1'],feuilles['Control 8 N-1']])
            extraction_nmoins1_c=extraction_nmoins1.copy()
            extraction_nmoins1_c=extraction_nmoins1_c.dropna(subset=['PROFIL'])
            if 'STATUT' in extraction_nmoins1_c.columns:
                extraction_nmoins1_c=extraction_nmoins1[~extraction_nmoins1['STATUT'].isin(['*','!!'])][['LOGIN','PROFIL']].dropna(subset='LOGIN').copy()
        

        if 'PROFIL' in extraction_brute_c:
            extraction_brute_c['PROFIL']= extraction_brute_c['PROFIL'].transform(sep)
        if 'PROFIL' in extraction_nmoins1_c:
            extraction_nmoins1_c['PROFIL']= extraction_nmoins1_c['PROFIL'].transform(sep)

        extraction_brute_gb=extraction_brute_c.groupby('LOGIN')['PROFIL'].agg(joindre).reset_index()
        extraction_nmoins1_gb=extraction_nmoins1_c.groupby('LOGIN')['PROFIL'].agg(joindre).reset_index()

        #jointure des deux dataframes par la colonne LOGIN
        combine=pd.merge(extraction_brute_gb,extraction_nmoins1_gb, on='LOGIN')
        combine['PROFIL_x']=combine['PROFIL_x'].apply(lambda x: set(x.split('-')))
        combine['PROFIL_y']=combine['PROFIL_y'].apply(lambda x: set(x.split('-')))
    
        combine['NB_CAR_x']=combine['PROFIL_x'].apply(lambda x: len(x))
        combine['NB_CAR_y']=combine['PROFIL_y'].apply(lambda x: len(x))

        #recupération des colonnes NEW_PROFIL et OLD_PROFIL
        modif_profil=combine.query('PROFIL_x != PROFIL_y & NB_CAR_x >= NB_CAR_y')
        modif_profil2=modif_profil[['LOGIN','PROFIL_x','PROFIL_y']]
        modif_profil2.columns=['LOGIN','NEW_PROFIL','OLD_PROFIL']
        modif_profil3=pd.merge( modif_profil2,extraction_brute_c, on='LOGIN').drop_duplicates(subset='LOGIN', keep='first')
        test_limitation=limitate(extraction_brute,['LOGIN','PROFIL'])
        # if test_limitation[0] and  (sheet_name1 != None and sheet_name2 != None) :

        return {'name_controle':'Contrôle modification de profil','nb_population':modif_profil3.shape[0],'population':json.loads(modif_profil3.to_json(date_format='iso',orient='records')),'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1]}
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produite:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle modification profil','nb_population':0,'population':None,'nb_echantillonnage':0,'echantillonnage':{},'limitation':None,'colonne_missing':'Erreur de couche', 'error':error_msg}
    except KeyError as e:
        error_msg="Une erreur de clé s'est produite:"+str(e)
        print(error_msg)
        # test_limitation=limitate(extraction_brute,['LOGIN','PROFIL'])
        
        return {'name_controle':'modification profil','nb_population':0,'population':None,'error':error_msg}
  


##ctrl des comptes inactifs
def ctrl_inactifs(extraction_brute0,extraction_nmoins1,feuilles,colonnes,couche,filename):
    extraction_brute=extraction_brute0.copy()
    extraction_brute=extraction_brute.dropna(subset=['LOGIN'])
    if 'PROFIL' in extraction_brute.columns:
        extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN', 'PROFIL'])
    else:
        extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN'])
    try:
        extraction_brute['DATE_DE_DERNIERE_CONNEXION']=pd.to_datetime(extraction_brute['DATE_DE_DERNIERE_CONNEXION'], errors='coerce')
        test_limitation=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION'])
        if test_limitation[0] and not extraction_brute['DATE_DE_DERNIERE_CONNEXION'].isnull().all() :
            # Formater la colonne dans le format souhaité (par exemple, 'YYYY-MM-DD HH:MM:SS')
            # extraction_brute['DATE_DE_DERNIERE_CONNEXION'] = extraction_brute['DATE_DE_DERNIERE_CONNEXION'].dt.strftime('%Y-%m-%d %H:%M:%S')
            # print(extraction_brute['DATE_DE_DERNIERE_CONNEXION'])
            if 'STATUT' in extraction_brute.columns:
                inactifs=extraction_brute.query('(DATE_DE_DERNIERE_CONNEXION == ""| DATE_DE_DERNIERE_CONNEXION.dt.year<=1970) & (STATUT in @liste_des_actives)')
            else:
                inactifs=extraction_brute.query('(DATE_DE_DERNIERE_CONNEXION == ""| DATE_DE_DERNIERE_CONNEXION.dt.year<=1970)')
            #Suppression de logins doublés
            inactifs=inactifs.drop_duplicates(subset='LOGIN', keep='first')  
            return {'name_controle':'Contrôle des comptes inactifs','nb_population':inactifs.shape[0],'population':json.loads(inactifs.to_json(date_format='iso',orient='records')),'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1]}
        return {'name_controle':'Contrôle des comptes inactifs','nb_population':0,'population':[],'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1]}
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produit:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des inactifs','nb_population':0,'population':[],'nb_echantillonnage':0,'echantillonnage':[],'limitation':None,'colonne_missing':'Erreur de couche', 'error':error_msg}
    except KeyError as e:
        error_msg="Une erreur de clé s'est produit:"+str(e)
        print(error_msg)
        # test_limitation=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION'])
        return {'name_controle':'Contrôle des inactifs','nb_population':0,'population':[],'error':error_msg}

    

##ctrl des comptes dormants
def ctrl_dormants(extraction_brute0,extraction_nmoins1,feuilles,colonnes,couche,filename,dmd):
    try:
        extraction_brute=extraction_brute0.copy()
        extraction_brute=extraction_brute.dropna(subset=['LOGIN'])
        extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN'])
        test_limitation=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION'])
        if test_limitation[0]  and not extraction_brute['DATE_DE_DERNIERE_CONNEXION'].isnull().all() :
            extraction_brute=extraction_brute.dropna(subset=['DATE_DE_DERNIERE_CONNEXION'])
            # extraction_brute['DATE_DE_DERNIERE_CONNEXION']=pd.to_datetime(extraction_brute['DATE_DE_DERNIERE_CONNEXION'])
            extraction_brute['DATE_DE_DERNIERE_CONNEXION']=pd.to_datetime(extraction_brute['DATE_DE_DERNIERE_CONNEXION'], errors='coerce')
            #filtre des comptes dormants
            
            dmd=pd.to_datetime(dmd)
            if 'STATUT' in extraction_brute.columns:
                dormants=extraction_brute[((dmd-extraction_brute['DATE_DE_DERNIERE_CONNEXION']).dt.days >= 90) & (extraction_brute['STATUT'].isin(liste_des_actives))]
            else:
                dormants=extraction_brute[((dmd-extraction_brute['DATE_DE_DERNIERE_CONNEXION']).dt.days >= 90)]
            #Suppression de logins doublés
            dormants=dormants.drop_duplicates(subset='LOGIN', keep='first')
            return {'name_controle':'Contrôle des comptes dormants','nb_population':dormants.shape[0],'population':json.loads(dormants.to_json(date_format='iso',orient='records')),'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1]}
        return {'name_controle':'Contrôle des comptes inactifs','nb_population':0,'population':[],'limitation':not(test_limitation[0]),'error':test_limitation[1]}
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produit:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des dormants','nb_population':0,'population':[],'nb_echantillonnage':0,'echantillonnage':[],'limitation':None,'colonne_missing':'Erreur de couche','error':error_msg}
    except KeyError as e:
        error_msg="Une erreur de clé s'est produit:"+str(e)
        print(error_msg)
        test_limitation=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION'])
        return {'name_controle':'Contrôle des dormants','nb_population':0,'population':[],'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1],'error':error_msg}
    

## ctrl des démissionnaires
#prendre en compte les comptes qui ont des cuid et non des logins
#supprimer les echantillonnages
def ctrl_demissionnaires(extraction_brute0,extraction_nmoins1,internes0,externes0,franchises0,gnoc0,feuilles,colonnes,couche,motif,filename):
    extraction_brute=extraction_brute0.copy()
    internes=internes0.copy()
    externes=externes0.copy()
    franchises=franchises0.copy()
    gnoc=gnoc0.copy()
    # print(internes)
    extraction_brute['LOGIN']=extraction_brute['LOGIN'].str.lower()
    extraction_brute=extraction_brute.dropna(subset=['LOGIN'])
    if 'CUID' in internes.columns:
        internes['CUID'] = internes['CUID'].fillna('')
        internes['CUID']=internes['CUID'].str.lower()
    if 'CUID' in externes.columns:
        externes['CUID'] = externes['CUID'].fillna('')
        externes['CUID']=externes['CUID'].str.lower()
    if 'CUID' in franchises.columns:
        franchises['CUID'] = franchises['CUID'].astype(str)
        franchises['CUID'] = franchises['CUID'].fillna('A')
        franchises['CUID']=franchises['CUID'].str.lower()
    if 'CUID' in gnoc.columns:
        gnoc['CUID'] = gnoc['CUID'].fillna('')
        gnoc['CUID']=gnoc['CUID'].str.lower()
    
    if couche!=3:
        # sheet_name1=rewritesheet(filename,['extraction_brute'])
        # extraction_brute=rewriteextractionapp(filename,sheet_name1)[0]
        # extraction_brute=rewritefinal(colonnes['extraction_brute'],filename,feuilles['extraction_brute'])
        # Formater la colonne dans le format souhaité (par exemple, 'YYYY-MM-DD HH:MM:SS')
        
        if 'DATE_DE_DERNIERE_CONNEXION' in extraction_brute.columns:
            extraction_brute['DATE_DE_DERNIERE_CONNEXION']=pd.to_datetime(extraction_brute['DATE_DE_DERNIERE_CONNEXION'], errors='coerce')
            extraction_brute['DATE_DE_DERNIERE_CONNEXION'] = extraction_brute['DATE_DE_DERNIERE_CONNEXION'].dt.strftime('%Y-%m-%d')
        if 'DATE_DESACTIVATION' in extraction_brute.columns:
            extraction_brute['DATE_DESACTIVATION']=pd.to_datetime(extraction_brute['DATE_DESACTIVATION'], errors='coerce')
            extraction_brute['DATE_DESACTIVATION'] = extraction_brute['DATE_DESACTIVATION'].dt.strftime('%Y-%m-%d')
 
        
   
    else :
        if 'DATE_DE_DERNIERE_CONNEXION' in extraction_brute.columns:
            extraction_brute['DATE_DE_DERNIERE_CONNEXION']=pd.to_datetime(extraction_brute['DATE_DE_DERNIERE_CONNEXION'], errors='coerce')
            extraction_brute['DATE_DE_DERNIERE_CONNEXION'] = extraction_brute['DATE_DE_DERNIERE_CONNEXION'].dt.strftime('%Y-%m-%d')
        if 'DATE_DESACTIVATION' in extraction_brute.columns:
            extraction_brute['DATE_DESACTIVATION']=pd.to_datetime(extraction_brute['DATE_DESACTIVATION'], errors='coerce')
            extraction_brute['DATE_DESACTIVATION'] = extraction_brute['DATE_DESACTIVATION'].dt.strftime('%Y-%m-%d')
    
    if 'DATE_DEPART' in internes.columns:
        internes['DATE_DEPART']=pd.to_datetime(internes['DATE_DEPART'], errors='coerce')
        internes['DATE_DEPART'] = internes['DATE_DEPART'].dt.strftime('%Y-%m-%d')
   
    if 'DATE_DEPART' in externes.columns:
        externes['DATE_DEPART']=pd.to_datetime(externes['DATE_DEPART'], errors='coerce')
        externes['DATE_DEPART'] = externes['DATE_DEPART'].dt.strftime('%Y-%m-%d')
 
   
    if 'DATE_DEPART' in franchises.columns:
        franchises['DATE_DEPART']=pd.to_datetime(franchises['DATE_DEPART'], errors='coerce')
        franchises['DATE_DEPART'] = franchises['DATE_DEPART'].dt.strftime('%Y-%m-%d')
  
    if 'DATE_DEPART' in gnoc.columns:
        gnoc['DATE_DEPART']=pd.to_datetime(gnoc['DATE_DEPART'], errors='coerce')
        gnoc['DATE_DEPART'] = gnoc['DATE_DEPART'].dt.strftime('%Y-%m-%d')
    nb_population=0
    population=None
    actives=None
    apresd=None
    apres48=None

    test_limitation=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION','STATUT','DATE_DESACTIVATION'])
    
    if  not (extraction_brute['LOGIN'].isnull().all()) :
        #Résultat 1 
        if 'LOGIN' in extraction_brute.columns and 'CUID' in internes.columns:
            s_internes=pd.merge(extraction_brute[extraction_brute['LOGIN'].isin(internes['CUID'])],internes[['CUID','DATE_DEPART']],left_on='LOGIN', right_on='CUID', how='inner')
            s_internes = s_internes.drop_duplicates(subset=['LOGIN'])
            s_internes0=s_internes.copy()
        else:
            s_internes=pd.DataFrame()
            s_internes0=pd.DataFrame()

        if 'LOGIN' in extraction_brute.columns and 'CUID' in externes.columns:
            s_externes=pd.merge(extraction_brute[extraction_brute['LOGIN'].isin(externes['CUID'])],externes[['CUID','DATE_DEPART']],left_on='LOGIN', right_on='CUID', how='inner')
            s_externes = s_externes.drop_duplicates(subset=['LOGIN'])
            s_externes0=s_externes.copy()
        else:
            s_externes=pd.DataFrame()
            s_externes0=pd.DataFrame()

        if 'LOGIN' in extraction_brute.columns and 'CUID' in franchises.columns:
            s_franchises=pd.merge(extraction_brute[extraction_brute['LOGIN'].isin(franchises['CUID'])],franchises[['CUID','DATE_DEPART']],left_on='LOGIN', right_on='CUID', how='inner')
            s_franchises = s_franchises.drop_duplicates(subset=['LOGIN'])
            s_franchises0 = s_franchises.copy()
        else:
            s_franchises = pd.DataFrame()
            s_franchises0 = pd.DataFrame()
        if 'LOGIN' in extraction_brute.columns and 'CUID' in gnoc.columns:
            s_gnoc=pd.merge(extraction_brute[extraction_brute['LOGIN'].isin(gnoc['CUID'])],gnoc[['CUID','DATE_DEPART']],left_on='LOGIN', right_on='CUID', how='inner')
            s_gnoc = s_gnoc.drop_duplicates(subset=['LOGIN'])
            s_gnoc0=s_gnoc.copy()
        else:
            s_gnoc = pd.DataFrame()
            s_gnoc0 = pd.DataFrame()
    
    s_ainternes=None
    s_aexternes=None
    s_afranchises=None
    s_agnoc=None

    if 'STATUT' in extraction_brute.columns:
        if  not extraction_brute['STATUT'].isnull().all() :
            #sorties encore actives après leur départ
            if 'STATUT' in s_internes.columns:
                s_ainternes=s_internes[s_internes['STATUT'].isin(liste_des_actives)]
            if 'STATUT' in s_externes.columns:
                s_aexternes=s_externes[s_externes['STATUT'].isin(liste_des_actives)]
            if 'STATUT' in s_franchises.columns:
                s_afranchises=s_franchises[s_franchises['STATUT'].isin(liste_des_actives)]
            if 'STATUT' in s_gnoc.columns:
                s_agnoc=s_gnoc[s_gnoc['STATUT'].isin(liste_des_actives)]
        
    apresd_internes=None
    apresd_externes=None
    apresd_franchises=None
    apresd_gnoc=None
    test_limitations1=[limitate(extraction_brute,['DATE_DE_DERNIERE_CONNEXION']),limitate(s_internes,['DATE_DEPART']),limitate(s_externes,['DATE_DEPART']),limitate(s_franchises,['DATE_DEPART']),limitate(s_gnoc,['DATE_DEPART'])]   
    if test_limitations1[0][0] :
        if test_limitations1[1][0]:
            #Comptes connectés après leur départ
            s_internes=s_internes.dropna(subset=['DATE_DEPART'])
            s_internes=s_internes.dropna(subset=['DATE_DE_DERNIERE_CONNEXION'])
            apresd_internes= s_internes[s_internes['DATE_DE_DERNIERE_CONNEXION']>s_internes['DATE_DEPART']] if (test_limitations1[1][0]) else None
        
        if test_limitations1[2][0]:
            s_externes=s_externes.dropna(subset=['DATE_DEPART'])
            s_externes=s_externes.dropna(subset=['DATE_DE_DERNIERE_CONNEXION'])
            apresd_externes= s_externes[s_externes['DATE_DE_DERNIERE_CONNEXION']>s_externes['DATE_DEPART']] if (test_limitations1[2][0]) else None
        if test_limitations1[3][0]:
            s_franchises=s_franchises.dropna(subset=['DATE_DEPART'])
            s_franchises=s_franchises.dropna(subset=['DATE_DE_DERNIERE_CONNEXION'])
            apresd_franchises= s_franchises[s_franchises['DATE_DE_DERNIERE_CONNEXION']>s_franchises['DATE_DEPART']] if (test_limitations1[3][0]) else None
        if test_limitations1[4][0]:
            s_gnoc=s_gnoc.dropna(subset=['DATE_DEPART'])
            s_gnoc=s_gnoc.dropna(subset=['DATE_DE_DERNIERE_CONNEXION'])
            apresd_gnoc=s_gnoc[s_gnoc['DATE_DE_DERNIERE_CONNEXION']>s_gnoc['DATE_DEPART']] if (test_limitations1[4][0]) else None
        
    apres48_internes=None
    apres48_externes=None
    apres48_franchises=None
    apres48_gnoc=None
    test_limitations2=[limitate(extraction_brute,['DATE_DESACTIVATION']),limitate(s_internes,['DATE_DEPART']),limitate(s_externes,['DATE_DEPART']),limitate(s_franchises,['DATE_DEPART']),limitate(s_gnoc,['DATE_DEPART'])]     
    if test_limitations2[0][0]:
        #Comptes désactivés après 48h
        s_internes2=s_internes.dropna(subset=['DATE_DESACTIVATION'])
        s_internes2['DATE_DESACTIVATION']=pd.to_datetime(s_internes2['DATE_DESACTIVATION'])
        if test_limitations2[1][0]:
            s_internes2=s_internes2.dropna(subset=['DATE_DEPART'])
            s_internes2['DATE_DEPART']=pd.to_datetime(s_internes2['DATE_DEPART'])
        # print(s_internes2.loc[s_internes2['DATE_DESACTIVATION'].apply(lambda x: isinstance(x, str))])
            apres48_internes=s_internes2[(s_internes2['DATE_DESACTIVATION'] - s_internes2['DATE_DEPART']).dt.days>2] if (test_limitations2[1][0]) else None
        else:
            apres48_internes=pd.DataFrame()            

        
        s_externes2=s_externes.dropna(subset=['DATE_DESACTIVATION'])
        s_externes2['DATE_DESACTIVATION']=pd.to_datetime(s_externes2['DATE_DESACTIVATION'])
        if test_limitations2[2][0]:
            s_externes2=s_externes2.dropna(subset=['DATE_DEPART'])
            s_externes2['DATE_DEPART']=pd.to_datetime(s_externes2['DATE_DEPART'])        
            apres48_externes=s_externes2[(s_externes2['DATE_DESACTIVATION'] - s_externes2['DATE_DEPART']).dt.days>2] if (test_limitations2[2][0]) else None
        else:
            apres48_externes=pd.DataFrame() 
        
        s_franchises2=s_franchises.dropna(subset=['DATE_DESACTIVATION'])
        s_franchises2['DATE_DESACTIVATION']=pd.to_datetime(s_franchises2['DATE_DESACTIVATION'])
        if test_limitations2[3][0]:
            s_franchises2=s_franchises2.dropna(subset=['DATE_DEPART'])
            s_franchises2['DATE_DEPART']=pd.to_datetime(s_franchises2['DATE_DEPART'])
            apres48_franchises=s_franchises2[(s_franchises2['DATE_DESACTIVATION'] - s_franchises2['DATE_DEPART']).dt.days>2] if ( test_limitations2[3][0]) else None
        else:
            apres48_franchises=pd.DataFrame()
        
        s_gnoc2=s_gnoc.dropna(subset=['DATE_DESACTIVATION'])
        s_gnoc2['DATE_DESACTIVATION']=pd.to_datetime(s_gnoc2['DATE_DESACTIVATION'])
        if test_limitations2[4][0]:
            s_gnoc2=s_gnoc2.dropna(subset=['DATE_DEPART'])
            s_gnoc2['DATE_DEPART']=pd.to_datetime(s_gnoc2['DATE_DEPART'])
            apres48_gnoc=s_gnoc2[(s_gnoc2['DATE_DESACTIVATION']-s_gnoc2['DATE_DEPART']).dt.days>2] if ( test_limitations2[4][0]) else None
        else:
            apres48_gnoc = pd.DataFrame()
    
       
    
    
    if(motif=='internes'):
        nb_population,population,actives,apresd,apres48=s_internes.shape[0],s_internes0,s_ainternes,apresd_internes,apres48_internes
    if(motif=='externes'):
        nb_population,population,actives,apresd,apres48=s_externes.shape[0],s_externes0,s_aexternes,apresd_externes,apres48_externes
    if(motif=='franchises'):
        nb_population,population,actives,apresd,apres48=s_franchises.shape[0],s_franchises0,s_afranchises,apresd_franchises,apres48_franchises
    if(motif=='gnoc'):
        nb_population,population,actives,apresd,apres48=s_gnoc.shape[0],s_gnoc0,s_agnoc,apresd_gnoc,apres48_gnoc

    if not (population is  None):
        population=population.assign(lot=f'{motif} - sortie')
    if not actives is  None:
        actives=actives.assign(lot=f'{motif} - sorties actives')
    if not ( apresd is  None):
        apresd=apresd.assign(lot=f'{motif} - connecté après départ')
    if not (apres48 is  None):
        apres48=apres48.assign(lot=f'{motif} - désactivé après 48H')
    l=[]
    for i in [population, actives,apresd,apres48]:
        if not (i is None):
            l.append(i)
    result_all= pd.concat(l, axis=0)
    try:  
        return {'name_controle':'Contrôle des démissionnaires1','catégorie':motif,'nb_population':nb_population,'population':json.loads(population.to_json(date_format='iso',orient='records')) if population is not None else {},'sorties_actives':json.loads(actives.to_json(date_format='iso',orient='records')) if actives is not None else {}, 'connectedafter':json.loads(apresd.to_json(date_format='iso',orient='records'))if apresd is not None else {},'apres48':json.loads(apres48.to_json(date_format='iso',orient='records'))if apres48 is not None else {},'result_all':json.loads(result_all.to_json(date_format='iso',orient='records')) }
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produit:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des démissionnaires2','catégorie':motif,'nb_population':0,'population':json.loads(population.to_json(date_format='iso',orient='records')) if population is not None else {},'sorties_actives':json.loads(actives.to_json(date_format='iso',orient='records'))if actives is not None else {}, 'connectedafter':json.loads(apresd.to_json(date_format='iso',orient='records')) if apresd is not None else {} ,'apres48':json.loads(apres48.to_json(date_format='iso',orient='records')) if apres48 is not None else {},'result_all':json.loads(result_all.to_json(date_format='iso',orient='records')),'limitation':None,'colonne_missing':'Erreur de couche','error':error_msg}
    except KeyError as e:
        # test_limitation1=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION','STATUT','DATE_DESACTIVATION'])
        error_msg="Une erreur de clé s'est produit:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des démissionnaires3','nb_population':0,'population':json.loads(population.to_json(date_format='iso',orient='records')) if population is not None else {},'sorties_actives':json.loads(actives.to_json(date_format='iso',orient='records')) if actives is not None else {}, 'connectedafter':json.loads(apresd.to_json(date_format='iso',orient='records')) if apresd is not None else {},'apres48':json.loads(apres48.to_json(date_format='iso',orient='records')) if apres48 is not None else {},'result_all':json.loads(result_all.to_json(date_format='iso',orient='records')),"error":error_msg}

###ctrl des comptes dupliqués
def ctrl_dupliques(extraction_brute0,extraction_nmoins1,feuilles,colonnes,couche,filename):
    extraction_brute=extraction_brute0.copy()
    echantillonnage=None
    df_logins_haves_users=None
    df_users_have_logins=None
    try:
        df=pd.DataFrame()
        if 'STATUT' in extraction_brute.columns.tolist():
            df=extraction_brute.query('STATUT in @liste_des_actives').copy()
        else:
            df=extraction_brute.copy()
        df=df.dropna(subset=['LOGIN'])
        # df=df.fillna('')
        df['NOM'].fillna('', inplace=True)
        df['PRENOMS'].fillna('', inplace=True)
        #Ajout de la colonne contenant LOGIN et PROFIL
        def concat_login_profil(row):
            if row['LOGIN']=='' and row['PROFIL']=='':
                return ''
            elif row['LOGIN']=='':
                return row['PROFIL']
            elif row['PROFIL']=='':
                return row['LOGIN']
            else:
                return str(row['LOGIN'])+""+str(row['PROFIL'])
            
        def concat_nom_prenom(row):

            if 'PRENOMS' not in df.columns.tolist():
                return row['NOM']
            
            elif 'PRENOMS' in df.columns.tolist() and 'NOM' in df.columns.tolist() :
                return str(row['NOM'])+""+str(row['PRENOMS'])
            else :
                return ''
        
        if  'PROFIL' in df.columns.tolist():
            
            df['concate_login_profil']=df.apply(concat_login_profil,axis=1)
        else:
             df['concate_login_profil']=df["LOGIN"]

        if 'NOM_COMPLET' in df.columns.tolist():
            df['concate_nom_prenom']=df['NOM_COMPLET']
        if 'NOM' in df.columns.tolist() or 'PRENOMS' in df.columns.to_list():
            df['concate_nom_prenom']=df.apply(concat_nom_prenom,axis=1)
        
        df['LOGIN2']=df['LOGIN'].copy()
        df['LOGIN']=df['concate_login_profil']
        df_noms_idem=df.copy()
        df_noms_idem=df_noms_idem.drop_duplicates(subset='LOGIN2')
        # print(df_noms_idem)
        #liste des dupliqués
        doublons1 = df.duplicated(subset='concate_login_profil' ,keep=False)
        df_doubles1=df[doublons1]
        #population des comptes dupliqués
        df_dupliques=df[df['concate_login_profil'].isin(df_doubles1['concate_login_profil'])]
        df_dupliques=df_dupliques.assign(lot='dupliqué')
        df_dupliques0=df_dupliques.copy()
        df_dupliques0=df_dupliques0.drop_duplicates(subset='concate_login_profil')

        #nombre de population des comptes dupliqués
        nb_compte_duplique= df_doubles1.shape[0]
        #listes des logins pour plusieurs users
        #dataframe interprété
        if 'concate_nom_prenom' in df.columns:
            occurence=df.groupby(['LOGIN','concate_nom_prenom']).size().reset_index(name='Count')
        else:
            occurence=df.groupby(['LOGIN',]).size().reset_index(name='Count')
        logins_doubles_couple=occurence.query('Count >1')['LOGIN'].tolist()
        
        
        logins_unique_double=df[~df['LOGIN'].isin(df_dupliques['LOGIN'].tolist())].dropna(subset='LOGIN')
        logins_unique_double=logins_unique_double[logins_unique_double['LOGIN'].isin(logins_doubles_couple)]
        logins_unique_double=logins_unique_double.drop_duplicates(subset='LOGIN', keep='first')
        
        logins_unique=df[~df['LOGIN'].isin(logins_unique_double['LOGIN'])].dropna(subset='LOGIN')
        logins_unique=logins_unique[~logins_unique.isin(df_dupliques['LOGIN'].tolist())].dropna(subset='LOGIN')
    
        df2=pd.concat([df_dupliques,logins_unique_double,logins_unique], axis=0, join='inner')
        
        #liste des noms complets doubles
        if 'concate_nom_prenom' in df2.columns:
            doublons2 = df2.duplicated(subset='concate_nom_prenom', keep=False)
            noms_doubles=df2[doublons2]['concate_nom_prenom']
            # print(noms_doubles)
        else:
            doublons2=None
            noms_doubles=None

        #liste des LOGINs doubles
        doublons3 = df2.duplicated(subset='LOGIN', keep=False)
        doublons4= df2.duplicated(subset='LOGIN2', keep=False)

        logins_doubles=df2[doublons3]['LOGIN']
        logins_doubles2=df2[doublons4]['LOGIN2']
        #Recuperation  des logins apparteant à plusieurs users
        liste_login_many_users=[]
        nb_logins_haves_users=0
        df_logins_haves_users=None
        def login_double_check(row):
            if(logins_doubles2 is not None and logins_doubles2.shape[0]!=0):
                if 'concate_nom_prenom' in df.columns:
                    if(row['LOGIN'] in logins_doubles2.tolist() and (row['concate_nom_prenom'] not in noms_doubles2.tolist())):
                        liste_login_many_users.append(row['LOGIN'])
                        return 'oui'
                else:
                     if(row['LOGIN'] in logins_doubles2.tolist()):
                        liste_login_many_users.append(row['LOGIN'])
                        return 'oui'
            return 'non'
        df['login pour pluieurs users']=df.apply(login_double_check, axis=1)
        df_logins_haves_users=df[df['login pour pluieurs users']=='oui']
        df_logins_haves_users=df_logins_haves_users.assign(lot='login pour plusieurs users')
        if 'concate_nom_prenom' in df_logins_haves_users.columns:
            df_logins_haves_users=df_logins_haves_users.dropna(subset=['concate_nom_prenom'])
        liste_login_many_users=list(set(liste_login_many_users))
        nb_logins_haves_users=len(liste_login_many_users)     
        
        #recupération des users ayant plusieurs logins
        nb_users_have_logins=0
        df_users_have_logins=None
        # print(noms_doubles)
        liste_user_many_logins=[]
        df3=df2.copy()
        df3=df3.drop_duplicates(subset=['LOGIN2','concate_nom_prenom'])
        doublons5= df3.duplicated(subset='concate_nom_prenom', keep=False)
        noms_doubles3=df3[doublons5]['concate_nom_prenom']
        def user_many_logins(row):
            if(noms_doubles is not None and noms_doubles.shape[0]!=0):
                if((row['concate_nom_prenom'] in noms_doubles3.tolist()) and row['concate_nom_prenom']!=''):
                # if((row['concate_nom_prenom'] in noms_doubles.tolist()) and row['concate_nom_prenom']!=''   and (row['LOGIN2'] not in logins_doubles2.tolist())):
                    liste_user_many_logins.append(row['concate_nom_prenom'])
                    return 'oui'     
            return 'non'
        
        df3['user a plusieurs logins']=df3.apply(user_many_logins, axis=1)
        df_users_have_logins=df3[df3['user a plusieurs logins']=='oui']
        df_users_have_logins=df_users_have_logins.dropna(subset=['concate_nom_prenom'])
        df_users_have_logins=df_users_have_logins.assign(lot='user avec plusieurs logins')
        if 'LOGIN2' in df_logins_haves_users.columns:
            df_users_have_logins=df_users_have_logins.dropna(subset=['LOGIN2'])
        liste_user_many_logins=list(set(liste_user_many_logins))
        nb_users_have_logins=len(liste_user_many_logins)  

        #recupération des utilisateur identifiques
        df_noms_idem['ID'] = range(1, len(df_noms_idem) + 1)
        # df_noms_idem=df_noms_idem.dropna(subset=['LOGIN2'])
        # print(df_noms_idem[['LOGIN2']])
        # Fonction personnalisée pour trouver les utilisateurs avec le même nom et au moins un prénom en commun
        def utilisateurs_avec_noms_et_prenoms_en_commun(groupe):
            utilisateurs_communs = []
            
            for i, user1 in groupe.iterrows():
                for j, user2 in groupe.iterrows():
                    if i != j:
                        prenoms1 = set(user1['PRENOMS'].split(' '))
                        prenoms2 = set(user2['PRENOMS'].split(' '))
                        if user1['NOM'] == user2['NOM'] and prenoms1 & prenoms2:
                            utilisateurs_communs.append(user1['ID'])
                            utilisateurs_communs.append(user2['ID'])
            
            return pd.Series(utilisateurs_communs, name='ID')
        # Utiliser groupby et apply pour trouver les utilisateurs avec le même nom et au moins un prénom en commun
        df_noms_idem=df_noms_idem[df_noms_idem['concate_nom_prenom']!='']
        noms_identiques = df_noms_idem.groupby('NOM').apply(utilisateurs_avec_noms_et_prenoms_en_commun).reset_index(drop=True)

        # Fusionner le résultat avec le DataFrame d'origine pour obtenir toutes les colonnes
        noms_identiques = df_noms_idem[df_noms_idem['ID'].isin(noms_identiques)]
        noms_identiques=noms_identiques.assign(lot='same user')

        #nombre d'echantillonnage à prendre
        nb_echantillonnage = echantillonneur(df_dupliques.shape[0]) if df_dupliques is not None else 0
        # population echantillonnée
        # echantillonnage=df_dupliques0.sample(n = nb_compte_duplique if nb_compte_duplique<=nb_echantillonnage else nb_echantillonnage)
        result_all= pd.concat([df_dupliques0,df_logins_haves_users,df_users_have_logins], axis=0)
        test_limitation=limitate(df,['LOGIN','NOM','PRENOMS'])
        return {'name_controle':'Contrôle des comptes dupliquées1','nb_population':df_dupliques0.shape[0],'population':json.loads(df_dupliques0.to_json(date_format='iso',orient='records')),'nb_echantillonnage':nb_echantillonnage,'echantillonnage':json.loads(echantillonnage.to_json(date_format='iso',orient='records')) if echantillonnage is not None else [], 'users_have_logins':json.loads(df_users_have_logins.to_json(date_format='iso',orient='records')),'logins_have_users':json.loads(df_logins_haves_users.to_json(orient='records')) if df_logins_haves_users is not None else [],'result_all': json.loads(result_all.to_json(date_format='iso',orient='records')),'noms_identiques':json.loads(noms_identiques.to_json(date_format='iso',orient='records')),'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1]}
    except KeyError as e:
        error_msg="Une erreur de clé s'est produite:"+str(e)
        print(error_msg)
        # test_limitation=limitate(df,['LOGIN','NOM','PRENOMS'])
        return {'name_controle':'Contrôle des comptes dupliquées2','nb_population':0,'population':[],'nb_echantillonnage':0,'echantillonnage':json.loads(echantillonnage.to_json(orient='records')) if echantillonnage is not None else [], 'users_have_logins':json.loads(df_users_have_logins.to_json(orient='records')) if df_users_have_logins is not None else [],'logins_have_users':json.loads(df_logins_haves_users.to_json(date_format='iso',orient='records')) if df_logins_haves_users is not None else [],'error':error_msg}
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produite:"+str(e)
        print(error_msg)
        # test_limitation=limitate(df,['LOGIN','NOM','PRENOMS'])
        return {'name_controle':'Contrôle des comptes dupliquées3','nb_population':0,'population':[],'nb_echantillonnage':0,'echantillonnage':json.loads(echantillonnage.to_json(orient='records'))if echantillonnage is not None else [], 'users_have_logins':json.loads(df_users_have_logins.to_json(orient='records')) if df_users_have_logins is not None else {},'logins_have_users':json.loads(df_logins_haves_users.to_json(date_format='iso',orient='records'))  if df_logins_haves_users is not None else [],'error':error_msg}
   


##ctrl désactivé réactivé
def ctrl_desac_reac(extraction_brute,extraction_nmoins1,feuilles,colonnes,couche,filename):
    
    try:
        extraction_brute_c=extraction_brute.copy()
        extraction_brute_c=extraction_brute_c.dropna(subset=['STATUT'])
        if 'PROFIL' in extraction_brute.columns:
            extraction_brute_c['PROFIL'] = extraction_brute_c['PROFIL'].fillna('')

        extraction_nmoins1_c=extraction_nmoins1.copy()
        extraction_nmoins1_c=extraction_nmoins1_c.dropna(subset=['STATUT'])
        if 'PROFIL' in extraction_nmoins1.columns:
            extraction_nmoins1_c['PROFIL'] = extraction_nmoins1_c['PROFIL'].fillna('')

        # extraction_brute_c=extraction_brute_c.drop_duplicates(keep='first')
        # extraction_nmoins1_c=extraction_nmoins1_c.drop_duplicates(keep='first')
        #Ajout de la colonne contenant LOGIN et PROFIL
        def concate_login_profil_statut(row):
            word=''
            if (row['LOGIN']!=''):
                word=word+str(row['LOGIN'])
            if (row['PROFIL'] and row['PROFIL']!=''):
                word=word+str(row['PROFIL'])
            return word
        # extraction_brute=extraction_brute_c.drop_duplicates(subset='LOGIN', keep='first')
        # extraction_nmoins1=extraction_nmoins1_c.drop_duplicates(subset='LOGIN', keep='first')
        
        #filtre
        extraction_brute_c=extraction_brute.copy()
        extraction_nmoins1_c=extraction_nmoins1.copy()
        
        
        if 'STATUT' in extraction_brute_c:
            extraction_brute_c['STATUT']=extraction_brute_c['STATUT'].str.lower()
            extraction_brute_c=extraction_brute_c[extraction_brute_c['STATUT'].isin(liste_des_actives)]
            extraction_brute_c=extraction_brute_c.drop_duplicates(subset='LOGIN',keep='first')
        if 'STATUT' in extraction_nmoins1_c:
            # print(extraction_nmoins1_c['STATUT'])
            extraction_nmoins1_c['STATUT']=extraction_nmoins1_c['STATUT'].str.lower()
            
            extraction_nmoins1_c=extraction_nmoins1_c[extraction_nmoins1_c['STATUT'].isin(liste_des_inactives)]
            extraction_nmoins1_c=extraction_nmoins1_c.drop_duplicates(subset='LOGIN',keep='first')

        #jointure   des deux dataframes par la colonne LOGIN
        combine=pd.merge(extraction_brute_c,extraction_nmoins1_c, on='LOGIN')
        result=combine[['LOGIN','NOM_x','STATUT_x','STATUT_y']]
        result.columns=['LOGIN','NOM','NEW_STATUT','OLD_STATUT']
        
        #nombre de la population
        nb_population = result.shape[0]
        #nombre d'echantillonnage à prendre
        nb_echantillonnage = echantillonneur(nb_population)
        #population echantillonnée
        echantillonnage=result.sample(n = nb_population if nb_population<=nb_echantillonnage else nb_echantillonnage)
        test_limitation=limitate(result,['LOGIN','STATUT'])
        # print('ok')
        return {'name_controle':'Contrôle des comptes désactivés-réactivés','nb_population':nb_population,'population':json.loads(result.to_json(date_format='iso',orient='records')),'nb_echantillonnage':nb_echantillonnage,'echantillonnage':json.loads(echantillonnage.to_json(date_format='iso',orient='records')), 'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1]}
    except KeyError as e:
        error_msg="Une erreur de clé s'est produite:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des comptes désactivés-réactivés','nb_population':0,'population':None,'nb_echantillonnage':0,'echantillonnage':None, 'limitation':'not(test_limitation1[0]) and not(test_limitation2[0])','colonne_missing':"test_limitation1[1]+test_limitation2[1]","error":error_msg}
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produite:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des comptes désactivés-réactivés','nb_population':0,'population':None,'nb_echantillonnage':0,'echantillonnage':None, 'limitation':'not(test_limitation1[0]) and not(test_limitation2[0])','colonne_missing':'test_limitation1[1]+test_limitation2[1]',"error":error_msg}


###ctrl créé désactivé -1
def ctrl_cree_desac_moins1(extraction_brute,extraction_nmoins1,feuilles,colonnes,couche,filename):
    test_limitation=limitate(extraction_brute,['DATE_CREATION','DATE_DESACTIVATION'])
    if test_limitation[0]:
        extraction_brute_c=extraction_brute.copy()
        extraction_brute_c=extraction_brute_c.dropna(subset=['LOGIN'])
        extraction_brute_c=extraction_brute_c.dropna(subset=['DATE_DESACTIVATION'])
        extraction_brute_c=extraction_brute_c.dropna(subset=['DATE_CREATION'])
        extraction_brute_c['DATE_DESACTIVATION']=pd.to_datetime(extraction_brute_c['DATE_DESACTIVATION'], errors='coerce')
        extraction_brute_c['DATE_CREATION']=pd.to_datetime(extraction_brute_c['DATE_CREATION'], errors='coerce')
        if 'STATUT' in extraction_brute_c.columns:
            extraction_brute_c=extraction_brute_c[(extraction_brute_c['STATUT'].isin(liste_des_inactives)) & ((extraction_brute_c['DATE_DESACTIVATION']-extraction_brute_c['DATE_CREATION']).dt.days<=30)]
            
        else:
            extraction_brute_c=extraction_brute_c[((extraction_brute_c['DATE_DESACTIVATION']-extraction_brute_c['DATE_CREATION']).dt.days<=30)]
    else:
        extraction_brute_c=None
    #nombre de la population
    nb_population = extraction_brute_c.shape[0] if extraction_brute_c is not None else 0
    return {'name_controle':'Contrôle des comptes créés et désactivés en -1 mois','nb_population':nb_population,'population':json.loads(extraction_brute_c.to_json(date_format='iso',orient='records')) if extraction_brute_c is not None else {},'limitation':not(test_limitation[0]),'colonne_missing':test_limitation[1]}
###ctrl mdp

def ctrl_mdp(extraction_brute,extraction_nmoins1,feuilles,colonnes,filename):
    strategie_mdp=StrategieDeMdp.query.get(1)
    politique_mdp_v=rewritefinal(colonnes['politique_mot_de_passe'],filename,feuilles['politique_mot_de_passe'])
    politique_mdp_v=politique_mdp_v['Valeur application'].tolist()
    def checker_mdp():
        resultat={'name_controle':'Contrôle de mot de passe',}
        if politique_mdp_v[0]<strategie_mdp.length:
            resultat['longueur_mdp']=[strategie_mdp.length,politique_mdp_v[0],False]
        else:
            resultat['longueur_mdp']=[strategie_mdp.length,politique_mdp_v[0],True]

        if politique_mdp_v[1].lower()==strategie_mdp.complexite.lower():
            resultat['complexite']=[strategie_mdp.complexite.lower(),politique_mdp_v[1].lower(),True]
        else:
            resultat['complexite']=[strategie_mdp.complexite.lower(),politique_mdp_v[1].lower(),False]

        if politique_mdp_v[2]<=strategie_mdp.lifetime:
            resultat['lifetime']=[strategie_mdp.lifetime,politique_mdp_v[2],True]
        else:
            resultat['lifetime']=[strategie_mdp.lifetime,politique_mdp_v[2],False]

        if politique_mdp_v[3]<=strategie_mdp.histo_mdp:
            resultat['historique_mdp']=[strategie_mdp.histo_mdp,politique_mdp_v[3],True]
        else:
            resultat['historique_mdp']=[strategie_mdp.histo_mdp,politique_mdp_v[3],False]

        if politique_mdp_v[4]<=strategie_mdp.nb_tentative:
            resultat['nb_tentative']=[strategie_mdp.nb_tentative,politique_mdp_v[4],True]
        else:
            resultat['nb_tentative']=[strategie_mdp.nb_tentative,politique_mdp_v[4],False]

        if politique_mdp_v[5].lower()=='oui' and strategie_mdp.expirable==True:
            resultat['expiration_mdp']=[strategie_mdp.expirable,politique_mdp_v[5],True]
        else:
            resultat['expiration_mdp']=[strategie_mdp.expirable,politique_mdp_v[5],False]
        resultat['conformite']=all([liste[2] for liste in resultat.values()])
        return resultat
    resultat=checker_mdp()
    res='conforme'if resultat['conformite']==True else 'non conforme'
    return resultat
    

##ctrl nomenclatures
def verifie_motif(chaine):
    chaine=str(chaine)
    # Utilisation d'une expression régulière pour le motif
    motif = r'^[A-Za-z]{4}\d{4}$'
    # Utilisation de re.IGNORECASE pour ignorer la casse
    if re.match(motif, chaine, re.IGNORECASE):
        return True
    else:
        return False
def cuid_empty(row):
    row['CUID']=""
    return row

def ctrl_nomenclatures(extraction_brute0,extraction_nmoins1,feuilles,colonnes,couche,filename):
    extraction_brute=extraction_brute0.copy()
    extraction_brute=extraction_brute.dropna(subset=['LOGIN'])
    login_pattern = r'^[a-zA-Z]{4}\d{4}$'
    if 'PROFIL' in extraction_brute.columns:
        extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN', 'PROFIL'])
    else:
        extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN'])
    try:

        if 'STATUT' in extraction_brute.columns:
            extraction_brute=extraction_brute.query('STATUT in @liste_des_actives')
        if 'CUID' in extraction_brute.columns:
            extraction_brute['CUID'] = extraction_brute['CUID'].fillna("")
            extraction_brute['CUID2'] = extraction_brute['CUID'].copy()
            nommenclature = extraction_brute[~(extraction_brute['LOGIN'].str.match(login_pattern) | extraction_brute['CUID'].str.match(login_pattern))]
        else:
            nommenclature = extraction_brute[~(extraction_brute['LOGIN'].str.match(login_pattern))]
          
        
        #Suppression de logins doublés
        nommenclature=nommenclature.drop_duplicates(subset='LOGIN', keep='first')  
        return {'name_controle':'Contrôle des nomenclatures','nb_population':nommenclature.shape[0],'population':json.loads(nommenclature.to_json(date_format='iso',orient='records'))}
        
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produit:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des nomenclatures','nb_population':0,'population':[],'nb_echantillonnage':0,'echantillonnage':[],'limitation':None,'colonne_missing':'Erreur de couche', 'error':error_msg}
    except KeyError as e:
        error_msg="Une erreur de clé s'est produit:"+str(e)
        print(error_msg)
        # test_limitation=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION'])
        return {'name_controle':'Contrôle des nomenclatures','nb_population':0,'population':[],'error':error_msg}

def ctrl_orphelins(extraction_brute0,extraction_nmoins1,feuilles,colonnes,couche,filename):
    extraction_brute=extraction_brute0.copy()
    extraction_brute=extraction_brute.dropna(subset=['LOGIN'])
    if 'PROFIL' in extraction_brute.columns:
        extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN', 'PROFIL'])
    else:
        extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN'])
    try:

        if 'STATUT' in extraction_brute.columns:
            extraction_brute=extraction_brute.query('STATUT in @liste_des_actives')
        if 'NOM' in extraction_brute.columns:
            extraction_brute['NOM'] = extraction_brute['NOM'].fillna("")
            extraction_brute['PRENOMS'] = extraction_brute['PRENOMS'].fillna("")
        orphelins = extraction_brute.query('NOM == "" & PRENOMS == ""')
        #Suppression de logins doublés
        orphelins=orphelins.drop_duplicates(subset='LOGIN', keep='first')  
        return {'name_controle':'Contrôle des orphelins','nb_population':orphelins.shape[0],'population':json.loads(orphelins.to_json(date_format='iso',orient='records'))}
        
    except AttributeError as e:
        error_msg="Une erreur d'attribut s'est produit:"+str(e)
        print(error_msg)
        return {'name_controle':'Contrôle des orphelins','nb_population':0,'population':[],'nb_echantillonnage':0,'echantillonnage':[],'limitation':None,'colonne_missing':'Erreur de couche', 'error':error_msg}
    except KeyError as e:
        error_msg="Une erreur de clé s'est produit:"+str(e)
        print(error_msg)
        # test_limitation=limitate(extraction_brute,['LOGIN','DATE_DE_DERNIERE_CONNEXION'])
        return {'name_controle':'Contrôle des orphelins','nb_population':0,'population':[],'error':error_msg}

