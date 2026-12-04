#!/bin/sh
#
################################################################################
# AUTHOR: G.ZELENAK
# DATE: 18.08.26.
# NAME: UPDATE_NEW.SH
# DESCRIPTION: GITEA UPDATE SCRIPT WITH DATE CUSTOMIZING IPTION
# PARAMS: DATE (%Y-%m-%d format) AND MESSAGE STRING DOUBLE QUOTED
# RETURN: 0 IF NO ERROR, OTHERWISE 1
################################################################################
#
# git commit with message
git_add() {
    git add .
}
git_commit(){
    local MSG="'$1'"
    git commit -a -m "'${MSG}'"
}
git_tag(){
    local TAG="$1"
    git tag -a ${TAG} -m "'${TAG}'"
}
# USAGE
usage() {
    printf "\033[1;33m\n"
    printf "  Usage of \033[37m$(basename $0)\033[33m [-hv] [-d <date>] [-t [tag]] [-m [message]]\n"
    echo 
    echo "      where"
    echo 
    echo "          -h - this help"
    echo "          -v - turn on verbose output" 
    printf "          -d <date> - \033[1;36mYYYY-mm-dd\033[1;33m (\033[32m%%Y-%%m-%%d\033[33m) format expected.\n"
    echo -e "          -t \"\e[1;37mtag\e[1;33m\" - the actual tag for the push."
    echo    "          -m \"message\" or NULL, latter case default message will be attached."
    printf "\033[0m\n"
    exit 1
}
# FETCH DATABASE VERSION STRING
get_adapt_msg() {
    if [ -e "ADAPTATION_STATUS" ]
    then
        MESSAGE=$(strings ADAPTATION_STATUS | grep -Eoe "([A-Z]{4}.[A-Z0-9]{3,4}.[0-9]{2}.[0-9]{6})")
    fi
}
get_adapt_tag() {
    if [ -e "ADAPTATION_STATUS" ]
    then
        TAG=$(strings ADAPTATION_STATUS | grep -Eo "([A-Z]{4}_[A-Z0-9]{3,4}_[0-9]{2}_[0-9]{6})")
    fi
}
# ERROR subs
invalid_date() {
    printf "\033[1;31mError: invalid DATE argument detected.\033[0m\n"
}
invalid_month() {
    printf "\033[1;31mError: invalid month detected.\033[0m\n"
}
invalid_day() {
    printf "\033[1;31mError: invalid day detected.\033[0m\n"
}
# CHECK DATE
check_date() {
    local YEAR=$
    local MONTH=
    local DAY=
    local DATE=$1
    if [ -z ${DATE} ]
    then
        invalid_date
        exit 1
    fi
    local STR=$(echo -n ${DATE} | sed -E "s/([0-9]{4}.[0-9]{2}.[0-9]{2})/\\1/")
    if [ -z ${STR} ]
    then
        invalid_date "Wrong date format detected - see help (-h)"
        exit 1
    fi
    YEAR=$(echo ${STR}| sed -E "s/^([0-9]{4}).*/\\1/")
    MONTH=$(echo ${STR}| sed -E "s/[0-9]{4}.([0-9]{2}).[0-9]{2}/\\1/")
    DAY=$(echo ${STR}| sed -E "s/.*([0-9]{2})$/\\1/")
    if [ ${YEAR} -gt 2022 ]
    then
        # printf "\033[1;35m"
        # echo "${YEAR} / ${MONTH} / ${DAY}"
        # printf "\033[0m\n"
        if [ ${MONTH} -gt 0 -a ${MONTH} -lt 13 ]
        then
            if [ ${DAY} -gt 0 -a ${DAY} -lt 32 ]
            then
                return 0
            else
                invalid_day
                return 3
            fi
        else
            invalid_month
            return 2
        fi
    fi
    return 1
}
# CHECK TAG
# CHECK MESSAGE
check_message() {
    if [ -z ${MESSAGE} ]
    then
        get_adapt_msg
    fi
}
# IF NO PARAMS, CALL USAGE AND EXIT
if [ $# -eq 0 ]
then
    usage
    exit 1
fi
# VARIABLES
GIT=$(command -v git)
CMD=$(basename $0)
REPO=$(basename `pwd`)
MSG="updating ${REPO}"
STATUS=1
TAG=
DATE=$(date +"%Y-%m-%d")
export GIT_AUTHOR_DATE=$(date +"%Y-%m-%dT%H:%M:%S")     #   "2025-12-02T23:59:00"  # change this to whatever date/time you want
export GIT_COMMITTER_DATE=$(date +"%Y-%m-%dT%H:%M:%S")  #   "2025-12-02T23:59:00"
VERBOSE=0
MESSAGE=
while getopts ':d:t:m:vh' opt; do
    case $opt in
        (h)   usage;;
        (v)   VERBOSE=$(expr $VERBOSE + 1); set -x;;
        (m)   MESSAGE=$OPTARG;;
        (d)   DATE=$OPTARG;;
        (t)   TAG=$OPTARG;;
        (:)   # "optional arguments" (missing option-argument handling)
            case $OPTARG in
                (a) 
                    echo ""
                    echo "    Error: required argument - see help (-h)"
                    echo ""
                    exit 1
                    ;; # error, according to our syntax
                (d) 
                    echo ""
                    echo "    Error: required argument - see help (-h)"
                    echo ""
                    exit 1
                    ;; # error, according to our syntax
                (m) :
                    # try to fetch from ADAPTATION_STATUS binary file
                    # if [ -e "ADAPTATION_STATUS" ]
                    # then
                    #     MESSAGE=$(strings ADAPTATION_STATUS | grep -Eoe ".*([A-Z]{4}.[A-Z0-9]{3,4}.[0-9]{2}.[0-9]{6}).*")
                    # fi
                    get_adapt_msg
                    ;;      # acceptable but does nothing
                (t) :
                    get_adapt_tag
                    ;;
            esac;;
        (*) 
            echo ""
            echo "    Error:Invalid arguments detected! - see help (-h)"
            usage
            ;;
    esac
done
shift "$OPTIND"
################################################################################
# MAIN SCRIPT
################################################################################
check_message
check_date ${DATE}
if [ $? -eq 0 ]
then
    # SETUP NEW GIT ENVIRONMENT VARIABLES BEFORE COMMITING...
    # printf "    > DATE: \033[1;37m${DATE}\033[0m ... \033[1;32mOK\033[0m\n"
    export GIT_AUTHOR_DATE="${DATE}T00:00:01"
    export GIT_COMMITTER_DATE="${DATE}T00:00:01"
else
    # RETURN FROM THE SCRIPT WITH ERROR
    if [ $? -gt 0 ]
    then
        # invalid_month
        exit 1
    fi
fi
echo   "            VERBOSE: $( test $VERBOSE -eq 0 && echo NO; test $VERBOSE -eq 1 && echo YES)"
printf "    GIT_AUTHOR_DATE: \033[1;35m${GIT_AUTHOR_DATE}\033[0m\n"
printf " GIT_COMMITTER_DATE: \033[1;35m${GIT_COMMITTER_DATE}\033[0m\n"
printf "            MESSAGE: \033[1;36m'$MESSAGE'\033[0m\n"
printf "                TAG: \033[1;34m'$TAG'\033[0m\n\n"
# env | grep "GIT_" && echo
#set -x
if [ ! -z ${GIT} ]
then
    git_add
    if [ $? -eq 0 -a ! -z ${TAG} ]
    then
        git_tag ${TAG} && echo
    fi 
    if [ $? -eq 0 ]
    then
        git_commit ${MESSAGE} && echo
    fi
    if [ ! -z ${TAG} ]
    then
        ${GIT} push origin --tags	
    fi
    ${GIT} push
fi
#set +x

